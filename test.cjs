const {start,move,legal,end}=require('./crossing.js');
const assert=require('node:assert/strict');
let wins=0,losses=0;
function test(s){
  assert(s.focuss>=0 && s.turn<=7);
  const actions=['walk','dash','slash'].filter(a=>legal(s,a));
  if(!actions.length){if(s.pos>=11)wins++;else losses++;return}
  assert(!end(s));
  for(const a of actions)test(move(s,a));
}
test(start());
assert(wins && losses);
console.log({wins,losses});

