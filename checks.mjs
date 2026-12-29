import {readFileSync} from 'node:fs'
import {Script,runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
{
const html=readFileSync('index.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
new Script(script)
const run=runInNewContext(script.split('const el=id')[0]+';transform')
assert.equal(run(' [9007199254740993, "a b"]',1),'[9007199254740993,"a b"]')
assert.throws(()=>run('{'))
assert.equal(run('{"a":[]}'), JSON.stringify({a:[]},null,2))
assert.equal(run('{"a":1,"a":2}',1),'{"a":1,"a":2}')
console.log('Passed index.html')
}