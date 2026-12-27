function start(){return {pos:0,turn:0,focuss:3}}
function ambush(s){return s.turn===2 || s.turn===5}
function end(s){return s.pos>=11 || s.turn>=7}
function legal(s,a){
  if(end(s))return false;
  if(ambush(s))return a==='slash' && s.focuss>=1;
  return a==='walk'||(a==='dash' && s.focuss>=2);
}
function move(s,a){
  if(!legal(s,a))return s;
  return {pos:s.pos+(a==='dash'?3:1),turn:s.turn+1,
    focuss:s.focuss+(a==='walk'?1:a==='dash'?-2:-1)};
}
if(typeof module!=='undefined')module.exports={start,move,legal,end};
if(typeof document!=='undefined'){
  const el=id=>document.getElementById(id);
  let state=start();
  function draw(){
    const s=state, trapped=ambush(s)&&!s.focuss;
    el('stats').textContent=(7-s.turn)+' LEFT / '+s.focuss+' FOCUS';
    el('track').innerHTML='<i class="on"></i>'.repeat(Math.min(11,s.pos))+'<i></i>'.repeat(Math.max(0,11-s.pos));
    el('msg').textContent=s.pos>=11?'Delivered. Inside the envelope is a ticket dated tomorrow.':
      end(s)?'The last train has gone. Try a faster route.':trapped?'Caught in an ambush. Save one focus next time.':
      ambush(s)?'Ambush! Cut through the shadows.':
      ambush({turn:s.turn+1})?'Ambush next turn. Keep one focus in reserve.':'Clear rails. Shadows attack on turns 3 and 6.';
    for(const a of ['walk','dash','slash']){
      el(a).disabled=!legal(s,a);
      el(a).onclick=()=>{state=move(state,a);draw()};
    }
  }
  el('reset').onclick=()=>{state=start();draw()};draw();
}

