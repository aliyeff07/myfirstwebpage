document.addEventListener('DOMContentLoaded', () => {
  const a = document.getElementById('a');
  const b = document.getElementById('b');
  const addBtn = document.getElementById('add');
  const subBtn = document.getElementById('sub');
  const resultEl = document.getElementById('result');

  function compute(op){
    const v1 = parseFloat(a.value);
    const v2 = parseFloat(b.value);
    const n1 = Number.isFinite(v1) ? v1 : 0;
    const n2 = Number.isFinite(v2) ? v2 : 0;
    let res = 0;
    if(op === 'add') res = n1 + n2;
    else res = n1 - n2;
    // show as-is, but trim trailing .0 when integer
    resultEl.textContent = (Number.isInteger(res) ? String(res) : String(res));
  }

  addBtn.addEventListener('click', () => compute('add'));
  subBtn.addEventListener('click', () => compute('sub'));

  // allow Enter key on inputs to compute add
  [a,b].forEach(inp => {
    inp.addEventListener('keydown', (e) => {
      if(e.key === 'Enter') compute('add');
    })
  });
});
