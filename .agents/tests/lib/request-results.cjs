const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { readResult } = require('../../skills/merge/scripts/request-result.cjs');
const fixtures = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const actions = new Set();
for (const fixture of fixtures) {
  const request = JSON.stringify(fixture.request);
  const result = fixture.response ?? fixture.result;
  const expected = fixture.valid ?? true;
  const outcome = readResult(request, JSON.stringify(result));
  if (expected) {
    const described = { read: 'usable', action: result.action, status: result.status };
    if (result.rehearsal) described.rehearsal = result.rehearsal.status;
    if (result.status === 'held') described.reason = result.reason;
    assert.deepEqual(outcome, described);
    actions.add(result.action);
    if (['release', 'preview'].includes(result.action)) {
      const wrongCommit = (result.commit.startsWith('a') ? 'b' : 'a').repeat(result.commit.length);
      for (const change of [{ commit: wrongCommit }, { migration: !result.migration }]) {
        assert.equal(readResult(request, JSON.stringify({ ...result, ...change })).read, 'refused');
      }
    }
  } else assert.equal(outcome.read, 'refused', fixture.name);
}
assert.deepEqual([...actions].sort(), ['health', 'logs', 'preview', 'release']);
assert.equal(readResult('{"action":"logs","action":"health"}', '{}').reason, 'duplicate property');
assert.equal(readResult('{', '{}').reason, 'invalid JSON');
console.log(`Read ${fixtures.length} request/result pairs and rejected mismatched bindings.`);
