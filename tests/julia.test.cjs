const test = require('node:test');
const assert = require('node:assert/strict');
const Story = require('../src/story.js');
const keys = node => node.choices.map(([, id]) => id);
test('Julia is optional and leaves the clock-tower route intact', () => {
  const s = Story.fresh('julian');
  assert.deepEqual(keys(Story.scene('phone', s)), ['busy','eggs','desk','julia','exit']);
  s.flags.signal = true;
  assert.deepEqual(Story.scene('phone',s).choices[0].slice(1), ['call',{call:true}]);
  s.flags.call = true;
  assert.equal(keys(Story.scene('phone',s))[0],'listen');
  assert.equal(Story.tasks(s).length,5);
});
test('Julia reacts to each lead, the optional choice, and the finale', () => {
  const j = Story.fresh('julian'), v = Story.fresh('vivian');
  assert.match(Story.scene('julia',j).line,/laundry lift/);
  assert.match(Story.scene('julia',v).line,/four seventeen/);
  const [promise, quiet] = Story.scene('juliaLine',j).choices;
  assert.deepEqual(promise.slice(1),['juliaPromise',{juliaNote:'promise'}]);
  assert.deepEqual(quiet.slice(1),['juliaQuiet',{juliaNote:'quiet'}]);
  Object.assign(j.flags,promise[2]);
  Object.assign(v.flags,quiet[2]);
  assert.match(Story.scene('julia',j).line,/pencil/);
  assert.match(Story.scene('julia',v).line,/spare line/);
  j.flags.ending = 'secret';
  assert.match(Story.scene('julia',j).line,/Neither sister/);
});
