// scriptEntradaP.js

let produtos = [];
const totalMaterials = {}; // acumulador

window.addEventListener('DOMContentLoaded', () => {
  const modelo    = document.getElementById('modelo');
  const tipo      = document.getElementById('tipo');
  const sexo      = document.getElementById('sexo');
  const tamanho   = document.getElementById('tamanho');
  const tecido    = document.getElementById('tecido');
  const quantidade = document.getElementById('quantidade');
  const materia   = document.getElementById('materia');
  const form      = document.getElementById('form-pedido');
  const salvarBtn = form.querySelector('button[type="submit"]');
  const pedidos   = document.querySelector('.pedidos-card');

  // 1) Carrega o JSON
  fetch('./db.json', { cache: 'no-store' })
    .then(r => r.json())
    .then(d => {
      produtos = d.produtos || [];
      popularModelos();
    })
    .catch(err => {
      console.error(err);
      alert('Erro ao carregar produtos.');
    });

  // Helpers
  const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
  function clear(sel, label) {
    sel.innerHTML = `<option disabled selected>Selecione o ${label}</option>`;
    sel.disabled = true;
  }

  // Populações em cadeia
  function popularModelos() {
    clear(modelo,'modelo');
    [...new Set(produtos.map(p=>p.modelo))].forEach(m => {
      modelo.innerHTML += `<option value="${m}">${cap(m)}</option>`;
    });
    modelo.disabled = false;
    resetBelow(modelo);
  }

  function popularTipos() {
    clear(tipo,'tipo');
    produtos
      .filter(p => p.modelo === modelo.value)
      .map(p => p.tipo)
      .filter((v,i,a)=>a.indexOf(v)===i)
      .forEach(t => {
        tipo.innerHTML += `<option value="${t}">${cap(t)}</option>`;
      });
    tipo.disabled = false;
    resetBelow(tipo);
  }

  function popularSexos() {
    clear(sexo,'sexo');
    produtos
      .filter(p => p.modelo===modelo.value && p.tipo===tipo.value)
      .map(p => p.sexo)
      .filter((v,i,a)=>a.indexOf(v)===i)
      .forEach(s => {
        sexo.innerHTML += `<option value="${s}">${s}</option>`;
      });
    sexo.disabled = false;
    resetBelow(sexo);
  }

  function popularTamanhos() {
    clear(tamanho,'tamanho');
    produtos
      .filter(p => p.modelo===modelo.value && p.tipo===tipo.value && p.sexo===sexo.value)
      .forEach(p => Object.keys(p.tamanhos).forEach(t=> {
        if (![...tamanho.options].some(o=>o.value===t))
          tamanho.innerHTML += `<option value="${t}">${t}</option>`;
      }));
    tamanho.disabled = false;
    resetBelow(tamanho);
  }

  function popularTecidos() {
    clear(tecido,'tecido');
    let mats = [];
    produtos
      .filter(p => p.modelo===modelo.value && p.tipo===tipo.value && p.sexo===sexo.value)
      .forEach(p => {
        (p.tamanhos[tamanho.value]||[])
          .filter(m=>m.unidade==='m')
          .forEach(m=> mats.push(m.material));
      });
    // filtro por categoria
    const key = `${modelo.value}|${tipo.value}|${sexo.value}`;
    const cat = {
      'camiseta|básica|Masculino':['algodão','piquet'],
      'camiseta|básica|':['algodão'],
      'camiseta|social|':['tricoline'],
      'manga longa|||':['algodão'],
      'saia|||':['poliéster','jeans'],
      'calça|baggy|':['jeans'],
      'calça|wide leg|':['jeans'],
      'calça|moletom|':['moletom'],
      'calça|legging|':['poliamida']
    };
    const allowed = cat[key] || [];
    if (allowed.length) {
      mats = mats.filter(m =>
        allowed.some(a => m.toLowerCase().includes(a))
      );
    }
    [...new Set(mats)].forEach(m => {
      tecido.innerHTML += `<option value="${m}">${cap(m)}</option>`;
    });
    tecido.disabled = false;
    quantidade.value = '';
    quantidade.disabled = true;
    salvarBtn.disabled = true;
  }

  // ao escolher tamanho
  tamanho.addEventListener('change', () => {
    popularTecidos();
    quantidade.disabled = false;
    salvarBtn.disabled = false;
  });

  // limpa selects abaixo
  function resetBelow(sel) {
    const order = [modelo, tipo, sexo, tamanho, tecido];
    const idx = order.indexOf(sel);
    order.slice(idx+1).forEach(s => clear(s, s.id));
    quantidade.value = '';
    quantidade.disabled = true;
    salvarBtn.disabled = true;
  }

  // Quando salva pedido
  form.addEventListener('submit', e => {
    e.preventDefault();
    const n = parseInt(quantidade.value,10) || 0;
    const matSel = tecido.value;
    // acumula somente se existe
    const prod = produtos.find(p =>
      p.modelo===modelo.value &&
      p.tipo===tipo.value &&
      p.sexo===sexo.value &&
      Array.isArray(p.tamanhos[tamanho.value]) &&
      p.tamanhos[tamanho.value].some(m=>m.material===matSel && m.unidade==='m')
    );
    if (prod) {
      const entry = prod.tamanhos[tamanho.value]
        .find(m => m.material===matSel && m.unidade==='m');
      totalMaterials[matSel] = (totalMaterials[matSel]||0) + (entry.quantidade||0)*n;
    }
    // atualiza resumo
    materia.value = Object.entries(totalMaterials)
      .map(([k,v])=>`${cap(k)}: ${v.toFixed(2)} m`)
      .join(' , ');

    // adiciona ao card
    const div = document.createElement('div');
    div.className = 'mb-3 p-2 bg-light rounded shadow-sm';
    div.innerHTML = `<strong>${n}x</strong> ${cap(modelo.value)} ${cap(tipo.value)} (${sexo.value}, tam. ${tamanho.value})<br>Tecido: ${cap(matSel)}`;
    const old = pedidos.querySelector('p.text-muted');
    if (old) old.remove();
    pedidos.appendChild(div);

    // reseta form (mantém matéria-prima)
    modelo.selectedIndex = 0;
    resetBelow(modelo);
  });

  // populadores iniciais
  modelo.addEventListener('change', popularTipos);
  tipo.addEventListener('change', popularSexos);
  sexo.addEventListener('change', popularTamanhos);
});

// TENTATIVA DB.JSON

async function salvarPedido() {
  const produtoId = parseInt(document.getElementById("produto").value);
  const tamanho = document.getElementById("tamanho").value;
  const quantidade = parseInt(document.getElementById("quantidade").value);

  const produto = produtos.find(p => p.id === produtoId);
  const materiais = produto.tamanhos[tamanho].map(mat => ({
      material: mat.material,
      unidade: mat.unidade,
      quantidadePorPeça: mat.quantidade,
      quantidadeTotal: mat.quantidade * quantidade,
      sobraTotal: mat.sobra ? mat.sobra * quantidade : 0
  }));

  const pedido = {
      produtoId: produto.id,
      nomeProduto: produto.nome,
      tamanho,
      quantidade,
      materiais
  };

  try {
      const res = await fetch("http://localhost:3000/pedidos", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(pedido)
      });

      if (res.ok) {
          alert("Pedido salvo com sucesso!");
          document.querySelector("form").reset();
          document.getElementById("materia").value = "";
          carregarPedidos();
      } else {
          alert("Erro ao salvar pedido.");
      }
  } catch (err) {
      console.error("Erro ao salvar pedido:", err);
  }
}
