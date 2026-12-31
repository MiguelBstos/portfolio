const link = document.getElementById('pedir'), itens = document.querySelectorAll('input');
function atualizar() {
  const s = [...itens].filter(i => i.checked).map(i => i.value);
  link.href = 'https://wa.me/5512991909224?text=' + encodeURIComponent('Olá, Miguel! Quero um orçamento' + (s.length ? ' para: ' + s.join(', ') + '.' : '.'))
}
itens.forEach(i => i.onchange = atualizar); atualizar();
const andamento = document.querySelector('.andamento');
const textos = ['Entendo o negócio e o problema.', 'Combinamos o projeto, prazo e valor.', 'Você acompanha cada etapa.', 'Revisão, publicação e orientação.'];
andamento.querySelectorAll('button').forEach(b => b.onclick = () => {
  andamento.dataset.etapa = b.dataset.n;
  andamento.querySelector('.detalhe').textContent = textos[b.dataset.n - 1];
  andamento.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
});

const topo = document.querySelector('.topo');
let esperando = false;
addEventListener('scroll', () => {
  if (esperando) return;
  esperando = true;
  requestAnimationFrame(() => {
    const total = document.documentElement.scrollHeight - innerHeight;
    topo.style.setProperty('--lido', total > 0 ? scrollY / total : 0);
    esperando = false;
  });
}, { passive: true });



document.querySelectorAll('.faixa span').forEach(s => {
  s.textContent = s.textContent.repeat(4);
});