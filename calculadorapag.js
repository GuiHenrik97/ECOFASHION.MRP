let produtosDB = null;
let carouselInstance = null;

const modeloMap = { calca: 'calça', blusa: 'camiseta', 'blusa-longa': 'manga longa', saia: 'saia' };
const displayMap = { calca: 'Calça', blusa: 'Camiseta', 'blusa-longa': 'Manga Longa', saia: 'Saia' };

let selecao = { modelo: null, genero: null, materiais: new Set() };

document.addEventListener('DOMContentLoaded', () => {
  const carouselEl = document.getElementById('carouselProduto');
  carouselInstance = bootstrap.Carousel.getOrCreateInstance(carouselEl);

  fetch('db.json')
    .then(resp => {
      if (!resp.ok) throw Error('Falha ao carregar db.json');
      return resp.json();
    })
    .then(data => produtosDB = data)
    .catch(err => console.error('Erro no fetch:', err));
});

function selecionarModelo(chave) {
  selecao.modelo = modeloMap[chave];
  document.getElementById('nomedomodelo').textContent = displayMap[chave];
  selecao.genero = null;
  document.querySelectorAll('.genero-btn').forEach(b => b.classList.remove('ativo'));
  selecao.materiais.clear();
  clearMaterialOptions();
  limparResultado();

  const menuImg = document.querySelector(`.modelo-item[onclick="selecionarModelo('${chave}')"] img`).src;
  document.querySelectorAll('#carouselProduto .carousel-item img').forEach(img => {
    img.src = menuImg;
    img.alt = displayMap[chave];
  });

  updateMateriaPrima();
}

function selecionarGenero(btnElem, genero) {
  document.querySelectorAll('.genero-btn').forEach(b => b.classList.remove('ativo'));
  btnElem.classList.add('ativo');
  selecao.genero = genero === 'F' ? 'Feminino' : 'Masculino';
  selecao.materiais.clear();
  clearMaterialOptions();
  updateMaterialOptions();
  updateMateriaPrima();
}

function updateMaterialOptions() {
  const container = document.querySelector('.material-group .d-flex.flex-column.gap-2');
  if (!produtosDB || !selecao.modelo || !selecao.genero) {
    container.innerHTML = '';
    return;
  }
  const prods = produtosDB.produtos.filter(p => p.modelo === selecao.modelo && p.sexo === selecao.genero);
  const mats = prods.map(p => p.tamanhos['P'][0]?.material).filter(Boolean);
  const uniques = [...new Set(mats)];
  container.innerHTML = '';
  uniques.forEach(mat => {
    const id = 'check-' + mat.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '');
    const wrapper = document.createElement('div');
    wrapper.className = 'd-flex align-items-center gap-2';
    wrapper.innerHTML = `
      <div class="checkbox-wrapper-12">
        <div class="cbx">
          <input id="${id}" type="checkbox" name="material" value="${mat}" onclick="selecionarMaterial(this)" />
          <label for="${id}"></label>
          <svg width="15" height="14" viewBox="0 0 15 14">
            <path d="M2 8.36364L6.23077 12L13 2" fill="none"></path>
          </svg>
        </div>
      </div>
      <label for="${id}" class="material-label">${mat}</label>
    `;
    container.appendChild(wrapper);
  });
}

function updateMateriaPrima() {
  const container = document.getElementById('materia-prima-texto');
  if (!produtosDB || !selecao.modelo || !selecao.genero) {
    container.innerHTML = '';
    return;
  }
  const prod = produtosDB.produtos.find(p => p.modelo === selecao.modelo && p.sexo === selecao.genero);
  if (!prod) {
    container.innerHTML = '';
    return;
  }
  let html = `<strong class="textgmp">${selecao.genero}</strong><br>`;
  Object.entries(prod.tamanhos).forEach(([size, items]) => {
    html += `<strong class="cortammp">${size}</strong> - ` +
      items.map(item => {
        let txt = `${item.quantidade} ${item.unidade} de ${item.material}`;
        if (item.sobra !== undefined) txt += ` (sobra: ${item.sobra}${item.unidade})`;
        return txt;
      }).join(', ') + '<br>';
  });
  container.innerHTML = html;
}

function clearMaterialOptions() {
  const container = document.querySelector('.material-group .d-flex.flex-column.gap-2');
  if (container) container.innerHTML = '';
}

function selecionarMaterial(cbElem) {
  document.querySelectorAll('input[name="material"]').forEach(cb => {
    if (cb !== cbElem) cb.checked = false;
  });
  selecao.materiais.clear();
  if (cbElem.checked) selecao.materiais.add(cbElem.value.toLowerCase());
  atualizarImagensSePossivel();
}

function atualizarImagensSePossivel() {
  if (!produtosDB || !selecao.modelo || !selecao.genero || selecao.materiais.size !== 1) return;
  const matSel = [...selecao.materiais][0];
  const prod = produtosDB.produtos.find(p =>
    p.modelo === selecao.modelo && p.sexo === selecao.genero &&
    Object.values(p.tamanhos).flat().some(item => item.material.toLowerCase().includes(matSel))
  );
  if (!prod) return;
  document.getElementById('nomedomodelo').textContent = prod.nome;
  const imgs = document.querySelectorAll('#carouselProduto .carousel-item img');
  if (imgs[0]) {
    imgs[0].src = prod.imagemFrente;
    imgs[0].alt = prod.nome + ' - frente';
  }
  if (imgs[1]) {
    imgs[1].src = prod.imagemCostas;
    imgs[1].alt = prod.nome + ' - costas';
  }
}

function alterarQuantidade(delta) {
  const inp = document.getElementById('quantidade');
  let val = parseInt(inp.value) + delta;
  inp.value = Math.max(val, parseInt(inp.min));
}

function calcularMateriaPrima() {
  if (!produtosDB || !selecao.modelo || !selecao.genero) {
    return alert('Selecione modelo e gênero antes de calcular.');
  }
  const qtdPeca = parseInt(document.getElementById('quantidade').value);
  const tamanho = document.getElementById('tamanho').value;
  const prod = produtosDB.produtos.find(p => p.modelo === selecao.modelo && p.sexo === selecao.genero);
  if (!prod) return alert('Produto não encontrado.');
  const itens = prod.tamanhos[tamanho] || [];
  const resEl = document.getElementById('resultado-texto');
  resEl.innerHTML = '';
  itens.forEach(item => {
    const total = item.quantidade * qtdPeca + (item.sobra || 0);
    const displayQty = item.unidade === 'm' ? total.toFixed(2) : total;
    const p = document.createElement('p');
    p.textContent = `${displayQty} ${item.unidade} de ${item.material}`;
    resEl.appendChild(p);
  });
}

function limparResultado() {
  document.getElementById('resultado-texto').innerHTML = 'Aqui aparecerá o resultado do cálculo com base nas seleções feitas.';
}

function toggleMateriaPrima() {
  document.getElementById('materia-conteudo').classList.toggle('collapsed');
}
