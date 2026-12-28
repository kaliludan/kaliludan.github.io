(() => {
  const cards = [...document.querySelectorAll('.card[data-group]')];
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const field = document.querySelector('#query');
  const status = document.querySelector('#result-count');
  let group = 'all';
  function update(){
    const q = (field?.value || '').normalize('NFKC').trim().toLowerCase();
    let n = 0;
    for(const card of cards){
      const show = (group === 'all' || card.dataset.group === group) &&
        (!q || q.split(/\s+/).every(word => (card.dataset.search || card.textContent).normalize('NFKC').toLowerCase().includes(word)));
      card.hidden = !show; if(show)n++;
    }
    if(status) status.textContent = n + ' 篇 / ' + n + ' posts';
    const empty = document.querySelector('#empty-results');
    if(empty)empty.hidden = n !== 0;
  }
  buttons.forEach(btn => btn.addEventListener('click',()=>{group=btn.dataset.filter;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));update()}));
  if(field){ const q = new URLSearchParams(location.search).get('q');if(q)field.value=q;field.addEventListener('input',update);field.closest('form')?.addEventListener('submit',e=>{e.preventDefault();update();history.replaceState(null,'','?q='+encodeURIComponent(field.value))});}
  update();
})();

(() => {
  const deck=document.querySelector('.cards[data-mixed]');
  const button=document.querySelector('#shuffle-posts');
  const randomize=items=>{for(let i=items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]]}return items};
  if(deck&&button)button.addEventListener('click',()=>{
    const groups={};
    deck.querySelectorAll(':scope > .card').forEach(c=>(groups[c.dataset.group]??=[]).push(c));
    Object.values(groups).forEach(randomize);
    const types=randomize(Object.keys(groups));
    while(Object.values(groups).some(a=>a.length))for(const type of types)if(groups[type].length)deck.append(groups[type].pop());
  });
  // Progressive enhancement: the archived source text stays intact in HTML.
  function makePanel(pre){
    if(pre.closest('.code-panel'))return;
    const code=pre.querySelector('code');if(!code)return;
    const raw=code.textContent;
    const panel=document.createElement('div');panel.className='code-panel';
    const bar=document.createElement('div');bar.className='code-toolbar';
    const file=document.createElement('span');file.textContent=pre.dataset.filename||'historical source · Python';
    const btn=document.createElement('button');btn.type='button';btn.className='code-copy';btn.textContent='Copy code';
    btn.addEventListener('click',async()=>{
      try{await navigator.clipboard.writeText(raw);btn.textContent='Copied';setTimeout(()=>btn.textContent='Copy code',1400)}
      catch{btn.textContent='Select code manually';setTimeout(()=>btn.textContent='Copy code',1800)}
    });
    bar.append(file,btn);pre.before(panel);panel.append(bar,pre);
    code.replaceChildren();
    raw.replace(/\r\n/g,'\n').split('\n').forEach((line,i)=>{
      const el=document.createElement('span');el.className='code-line';el.dataset.line=String(i+1);
      const pieces=(line||' ').match(/#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:def|class|from|import|return|if|elif|else|for|in|while|raise|assert|with|as|try|except|break|continue|None|True|False|and|or|not|lambda)\b|\b\d+(?:\.\d+)?\b|./g)||[' '];
      for(const part of pieces){
        const token=document.createElement('span');token.textContent=part;
        if(part.startsWith('#'))token.className='token-comment';
        else if(part.startsWith('"')||part.startsWith("'"))token.className='token-string';
        else if(/^(def|class|from|import|return|if|elif|else|for|in|while|raise|assert|with|as|try|except|break|continue|None|True|False|and|or|not|lambda)$/.test(part))token.className='token-keyword';
        else if(/^\d/.test(part))token.className='token-number';
        el.append(token);
      }
      code.append(el);
    });
  }
  document.querySelectorAll('.prose.technical pre').forEach(makePanel);
})();

(() => {
 const deck=document.querySelector('.home-editorial .cards[data-mixed]');
 if(!deck)return;
 const filters=[...document.querySelectorAll('[data-filter]')];
 for(const button of filters)button.addEventListener('click',()=>{
  deck.classList.toggle('feature-layout',button.dataset.filter==='all');
 });
 for(const link of document.querySelectorAll('[data-jump-filter]')){
  link.addEventListener('click',()=>{
   filters.find(b=>b.dataset.filter===link.dataset.jumpFilter)?.click();
  });
 }
})();
