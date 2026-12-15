import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// DSH 0.3.0-rc.2 (cordis 4.2.0) compatibility anchors:
//   - dsh-app-boot's plugin compatibility gate reads `engines.dsh` (with includePrerelease) when present
//   - ToolDefinition.parameters is forwarded verbatim as the model-visible `input_schema`
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'))

process.env.DSH_HOME = mkdtempSync(path.join(os.tmpdir(), 'dsh-design-compat-'))
const { apply } = await import('../index.js')

function boot() {
  const state = { tool: null }
  apply({
    effect: (fn) => fn(),
    webServer: { register: () => () => {} },
    tools: { register: (definition) => { state.tool = definition; return () => {} } },
    logger: { warn: () => {} },
  })
  return state.tool
}

const tool = boot()

test('manifest declares the DSH runtime range the host compatibility gate reads', () => {
  assert.equal(pkg.engines.dsh, '^0.3.0-rc.2')
  assert.equal(pkg.peerDependencies['@deepseek-ai/dsh-client-ui-conversation'], '^0.3.0-rc.2')
  assert.equal(pkg.peerDependencies.react, '^19.3.1')
})

test('design_md.parameters is an object-rooted JSON Schema, not the defineTool property map', () => {
  const p = tool.parameters
  assert.equal(p.type, 'object')
  assert.deepEqual(p.required, ['action'])
  assert.deepEqual(p.properties.action.enum, ['list', 'get'])
  assert.equal('required' in p.properties.action, false)
  for (const name of ['query', 'category', 'slug', 'withDesign', 'offset']) {
    assert.equal(typeof p.properties[name].type, 'string', name)
    assert.equal('required' in p.properties[name], false, name)
  }
  assert.equal(p.properties.withDesign.type, 'boolean')
  assert.equal(p.properties.offset.type, 'number')
})

test('design_md output schema stays object-rooted for the tool pipeline validator', () => {
  assert.equal(tool.output.schema.type, 'object')
  assert.ok(tool.output.schema.properties)
})
