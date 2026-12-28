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
