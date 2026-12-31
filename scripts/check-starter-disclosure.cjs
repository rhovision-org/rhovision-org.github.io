const assert = require('assert').strict
const fs = require('fs')
const path = require('path')
const { parseComponent, compile } = require('vue-template-compiler')
const root = process.argv[2] || path.join(__dirname, '..')
const source = fs.readFileSync(path.join(root, 'src/templates/Starter.vue'), 'utf8')
const { template } = parseComponent(source)
const result = compile(template.content)
assert.deepEqual(result.errors, [], 'Starter template must compile with the locked Vue 2 compiler')
function walk(node, pred) {
  if (!node) return
  if (pred(node)) return node
  for (const child of node.children || []) {
    const found = walk(child, pred)
    if (found) return found
  }
}
const attr = (node, key, value) =>
  (node.attrsList || []).some(a => a.name === key && a.value === value)
const disclosure = walk(result.ast, n => n.tag === 'details')
assert.ok(disclosure, 'Install now must use native details')
const children = disclosure.children.filter(n => n.type === 1)
assert.equal(children[0].tag, 'summary', 'first element child is the keyboard-operable summary')
assert.equal(children[0].children[0].text.trim(), 'Install now')
assert.equal(children[1].tag, 'div')
const panel = children[1]
assert.ok(walk(panel, n => n.tag === 'span' && n.ref === '"command"'), 'copy source ref is preserved')
assert.ok(walk(panel, n => n.tag === 'button' && n.events && n.events.click && n.events.click.value === 'copyCommand()'))
assert.ok(walk(panel, n => n.tag === 'a' && attr(n, ':href', 'codeSandboxUrl')))
assert.ok(walk(panel, n => n.tag === 'a' && attr(n, ':href', 'netlifyDeployUrl')))
assert.ok(!/\bvue-popover\b/.test(source))
assert.ok(!JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).dependencies['vue-popover'])
assert.ok(!/^vue-popover@/m.test(fs.readFileSync(path.join(root, 'yarn.lock'), 'utf8')))
console.log('PASS: Vue 2 Starter disclosure compiles, native summary and existing actions are preserved')
