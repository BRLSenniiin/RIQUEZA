// ══════════════════════════════════════════════════════════════════════════
// js/central/guia.js — textos explicativos da Central de Estratégia
// ══════════════════════════════════════════════════════════════════════════
// QUANDO MEXER: para mudar um texto. Cada linha é 'título do bloco': 'explicação'.
// COMO: só acrescenta parágrafos na tela; não lê nem grava os seus dados.
// ══════════════════════════════════════════════════════════════════════════
(function(){
  var AREAS={
    cockpit:['Cockpit: o seu resumo do dia','Junta os números das outras áreas numa tela só. Aqui você acompanha; para lançar ou mudar algo, use a área correspondente.'],
    planilha:['Planilha: operações de opções binárias','Lance cada operação como no Excel. A banca, a taxa de acerto e os gráficos são calculados a partir dessas linhas.'],
    financeiro:['Financeiro: onde está o seu dinheiro','Contas, entradas, saídas e transferências. Serve para ver quanto sobra no mês, controlar limites e acompanhar metas.'],
    maquina:['Máquina: o plano do mês','Você informa a meta e os valores esperados, e ela distribui os dias de lucro e sem lucro. É uma projeção para se organizar, não uma garantia de resultado.'],
    diario:['Diário: o que você fez e aprendeu','Guarda decisões, resultados, anotações, aprendizados e ideias, ligados aos seus sistemas (as áreas ou estratégias que você acompanha).']
  };
  var BOTOES='Registro: uma decisão e o resultado dela. Anotação: texto livre. Aprendizado: uma lição para lembrar. Ideia: algo para testar depois. Sistema: uma área ou estratégia que você acompanha.';
  var BLOCOS={
    cockpit:{
      'Mapa dos dias':'Cada quadrado é um dia. A cor mostra se o resultado foi positivo ou negativo.',
      'Hoje':'Resultado e registros de hoje, e o que o plano previa para o dia.',
      'Curva de capital':'Soma dos seus resultados ao longo do tempo.',
      'Resultado por dia':'Ganho ou perda em cada um dos últimos 30 dias.',
      'Ativos que mais rendem':'Os ativos da Planilha ordenados pelo lucro, com a taxa de acerto de cada um.',
      'Orçamento do mês':'Quanto de cada limite de gasto você já usou. Os limites são definidos no Financeiro.',
      'Metas':'O avanço das metas criadas no Financeiro.',
      'Atividade recente':'Os últimos registros. Clique num deles para abrir.',
      'Papel de hoje':'Rascunho rápido do dia.'
    },
    planilha:{
      'grade':'Uma linha por operação: ativo, direção, valor, payout e resultado. Dá para colar linhas copiadas do Excel.',
      'Desempenho por ativo':'Compara quantidade de operações, acerto e lucro de cada ativo.',
      'CALL × PUT':'Mostra em qual direção você tem acertado mais.'
    },
    financeiro:{
      'Fluxo de caixa':'O que entrou e saiu em cada um dos últimos 12 meses.',
      'Para onde foi o dinheiro':'As saídas do mês separadas por categoria.',
      'Patrimônio ao longo do tempo':'A soma das contas mês a mês.',
      'Lançamentos':'Registre aqui cada entrada, saída ou transferência entre contas.',
      'Orçamento do mês':'Defina um limite por categoria. A barra avisa quando o gasto chega perto.',
      'Metas':'Valor que você quer juntar. A barra mostra quanto já foi e a previsão no ritmo atual.'
    },
    maquina:{
      'Montador de dias':'1. Marque os dias em que você opera. 2. Informe a meta, o ganho e a perda médios. 3. Clique em Montar plano.',
      'Calculadora':'Faça contas sem sair da tela. A fita guarda o que foi calculado.',
      'Papel':'Uma folha para cada dia. Ela pode virar anotação do Diário.'
    },
    diario:{
      'Calendário':'Clique num dia para ver o que foi registrado nele.',
      'Resultados':'Curva acumulada e total por mês dos registros com valor.',
      'Linha do tempo':'Seus registros, do mais recente para o mais antigo.',
      'Aprendizados':'As lições anotadas, para consultar antes de decidir de novo.',
      'Anotações':'Textos livres. Dá para ligar cada um a um sistema.',
      'Ideias':'Escreva e aperte Enter. Depois a ideia pode virar um registro.'
    }
  };
  function p(cls,texto){var e=document.createElement('p');e.className=cls;e.textContent=texto;return e;}
  function aplicar(){
    var v=document.getElementById('jr-view'); if(!v) return;
    var on=v.querySelector('.jr-dk.on'), topo=v.querySelector('.jr-top'); if(!on||!topo) return;
    var id=on.getAttribute('data-w'), a=AREAS[id];
    var qa=topo.querySelector('.jr-qa');
    if(qa&&!topo.querySelector('.jg-bot')) topo.appendChild(p('jg-bot',BOTOES));
    if(a&&!v.querySelector('.jg-area')){
      var box=document.createElement('div'); box.className='jg-area';
      var t=document.createElement('h3'); t.textContent=a[0]; box.appendChild(t); box.appendChild(p('',a[1]));
      topo.parentNode.insertBefore(box,topo.nextSibling);
    }
    var textos=BLOCOS[id]||{};
    v.querySelectorAll('.jr-pn-h,.jc-card>header,.jf-sec-h').forEach(function(h){
      if(h.nextElementSibling&&h.nextElementSibling.classList.contains('jg-txt')) return;
      var nome=(h.querySelector('.jr-pn-t')||h.querySelector('span')||h).textContent.trim();
      for(var k in textos){ if(nome.indexOf(k)===0){ h.parentNode.insertBefore(p('jg-txt',textos[k]),h.nextSibling); break; } }
    });
    var fx=v.querySelector('.jg-fx');
    if(textos.grade&&fx&&!v.querySelector('.jg-grade')){ var g=fx.parentNode; g.parentNode.insertBefore(p('jg-txt jg-grade',textos.grade),g); }
  }
  new MutationObserver(aplicar).observe(document.body,{childList:true,subtree:true});
  aplicar();
})();
