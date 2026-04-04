const fs = require('fs');
const path = 'src/pages/Settings/Settings.jsx';
const text = fs.readFileSync(path, 'utf8');
const open = (text.match(/<div(\s|>)/g)||[]).length;
const close = (text.match(/<\/div>/g)||[]).length;
console.log('open', open, 'close', close);
// now check location of each open / close with stack-like simulation on all <div> and </div>
let idx = 0;
const tokens = [];
const regex = /<div(\s|>)|<\/div>/g;
while(true){
  const m = regex.exec(text);
  if(!m) break;
  tokens.push({type: m[0].startsWith('</') ? 'close' : 'open', idx: m.index});
}
const stack = [];
for(const token of tokens){
  if(token.type==='open') stack.push(token);
  else {
    if(stack.length===0){
      console.log('extra close at', token.idx); break;
    }
    stack.pop();
  }
}
console.log('open unmatched', stack.length);
if(stack.length>0){
  console.log('first unmatched open at', stack[0]);
}
