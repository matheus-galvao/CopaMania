// =============================================
//  script.js — Copa Mania
//  Projeto escolar | HTML + CSS + JavaScript
// =============================================


// -----------------------------------------------
// 1. MODO ESCURO / CLARO
// -----------------------------------------------

function alternarTema() {
  const html = document.documentElement;
  const btn  = document.getElementById('btn-tema');

  if (html.getAttribute('data-tema') === 'claro') {
    html.setAttribute('data-tema', 'escuro');
    btn.textContent = '☀️';
  } else {
    html.setAttribute('data-tema', 'claro');
    btn.textContent = '🌙';
  }
}


// -----------------------------------------------
// 2. ROLAR SUAVEMENTE ATÉ UMA SEÇÃO
// -----------------------------------------------

function rolar(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}


// -----------------------------------------------
// 3. ANIMAÇÃO DOS NÚMEROS (contador animado)
//    Os números na hero sobem de 0 até o valor final
// -----------------------------------------------

function animarContador(elemento, valorFinal, duracao) {
  let inicio = 0;
  // Calcula o incremento baseado no valor final e duração
  const incremento = valorFinal / (duracao / 16); // ~60fps

  function atualizar() {
    inicio += incremento;
    if (inicio < valorFinal) {
      // Math.floor: sempre mostra número inteiro
      elemento.textContent = Math.floor(inicio);
      requestAnimationFrame(atualizar);
    } else {
      elemento.textContent = valorFinal;
    }
  }

  atualizar();
}

// Inicia os contadores quando a seção hero fica visível
function iniciarContadores() {
  const numeros = document.querySelectorAll('.num-valor');
  numeros.forEach(function(el) {
    const valorFinal = parseInt(el.getAttribute('data-alvo'));
    animarContador(el, valorFinal, 1800); // 1800ms de duração
  });
}

// Usa IntersectionObserver para disparar a animação
// quando o elemento entra na tela
const observadorHero = new IntersectionObserver(function(entradas) {
  entradas.forEach(function(entrada) {
    if (entrada.isIntersecting) {
      iniciarContadores();
      observadorHero.disconnect(); // só roda uma vez
    }
  });
}, { threshold: 0.3 });

const heroNumeros = document.querySelector('.hero-numeros');
if (heroNumeros) observadorHero.observe(heroNumeros);


// -----------------------------------------------
// 4. INFORMAÇÕES DOS PAÍSES CAMPEÕES
// -----------------------------------------------

const dadosCampeoes = {
  'brasil': {
    nome: '🇧🇷 Brasil — Pentacampeão',
    texto: 'O Brasil é o único pentacampeão da Copa do Mundo e o único país a ter participado de todas as 22 edições do torneio. Suas conquistas foram construídas com gerações de craques, de Pelé a Ronaldo Fenômeno.',
    anos: ['1958 – Suécia', '1962 – Chile', '1970 – México', '1994 – EUA', '2002 – Japão/Coreia']
  },
  'alemanha': {
    nome: '🇩🇪 Alemanha — Tetracampeã',
    texto: 'A Alemanha é conhecida pela disciplina tática e consistência. Alcançou 8 finais de Copa do Mundo no total — a mais recente vitória foi em 2014, no Brasil, com gol de Mario Götze na prorrogação contra a Argentina.',
    anos: ['1954 – Suíça', '1974 – Alemanha Ocidental', '1990 – Itália', '2014 – Brasil']
  },
  'italia': {
    nome: '🇮🇹 Itália — Tetracampeã',
    texto: 'A Itália tem tradição defensiva histórica — a "Catenaccio". Conquistou 4 títulos mundiais e foi vice-campeã em 3 outras edições. Sua última conquista foi em 2006, na Alemanha, com Zidane sendo expulso na final.',
    anos: ['1934 – Itália', '1938 – França', '1982 – Espanha', '2006 – Alemanha']
  },
  'argentina': {
    nome: '🇦🇷 Argentina — Tricampeã',
    texto: 'A Argentina conquistou seu terceiro título em 2022 no Qatar, encerrando a espera de 36 anos pelo bicampeonato. Lionel Messi, eleito o melhor jogador do torneio, finalmente levou a tão esperada Copa do Mundo.',
    anos: ['1978 – Argentina', '1986 – México', '2022 – Qatar']
  },
  'franca': {
    nome: '🇫🇷 França — Bicampeã',
    texto: 'A França conquistou seu primeiro título em casa, em 1998, e o segundo em 2018 na Rússia. Conhecida pela diversidade de seus jogadores, a seleção francesa conta com estrelas como Zidane, Henry, Mbappé e Benzema.',
    anos: ['1998 – França', '2018 – Rússia']
  },
  'uruguai': {
    nome: '🇺🇾 Uruguai — Bicampeão',
    texto: 'O Uruguai foi o primeiro campeão mundial em 1930 e repetiu o feito em 1950, com o Maracanazo — vitória épica sobre o Brasil no Maracanã. Apesar do tamanho pequeno, é um dos países com maior história no futebol.',
    anos: ['1930 – Uruguai', '1950 – Brasil']
  },
  'espanha': {
    nome: '🇪🇸 Espanha — Campeã',
    texto: 'A Espanha conquistou seu único título em 2010 na África do Sul, com o famoso estilo "tiki-taka". Iniesta marcou o gol decisivo na final contra a Holanda na prorrogação. Era a geração mais talentosa da história espanhola.',
    anos: ['2010 – África do Sul']
  },
  'inglaterra': {
    nome: '🏴󠁧󠁢󠁥󠁮󠁧󠁿 Inglaterra — Campeã',
    texto: 'A Inglaterra é a criadora do futebol moderno e conquistou seu único título em casa, em 1966. A vitória por 4 a 2 sobre a Alemanha Ocidental na final foi marcada por um gol controverso de Geoff Hurst.',
    anos: ['1966 – Inglaterra']
  }
};

function mostrarCampeon(pais) {
  const painel   = document.getElementById('painel-campeon');
  const conteudo = document.getElementById('painel-conteudo');
  const dados    = dadosCampeoes[pais];

  if (!dados) return;

  // Monta o HTML do painel
  let anoPills = dados.anos.map(function(a) {
    return '<span class="ano-pill">' + a + '</span>';
  }).join('');

  conteudo.innerHTML =
    '<h3>' + dados.nome + '</h3>' +
    '<p>' + dados.texto + '</p>' +
    '<div class="anos-lista">' + anoPills + '</div>';

  painel.classList.remove('oculto');
  painel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function fecharPainel() {
  document.getElementById('painel-campeon').classList.add('oculto');
}


// -----------------------------------------------
// 5. QUIZ
// -----------------------------------------------

const perguntasQuiz = [
  {
    p: 'Quem é o maior artilheiro da história das Copas do Mundo?',
    op: ['Ronaldo Fenômeno', 'Pelé', 'Miroslav Klose', 'Gerd Müller'],
    c: 2
  },
  {
    p: 'Qual país sediou a Copa do Mundo de 2022?',
    op: ['Rússia', 'Emirados Árabes', 'Qatar', 'Arábia Saudita'],
    c: 2
  },
  {
    p: 'O Brasil ganhou quantas Copas do Mundo?',
    op: ['4', '5', '6', '3'],
    c: 1
  },
  {
    p: 'Em que cidade brasileira ocorreu o "Mineirazo" em 2014?',
    op: ['Rio de Janeiro', 'São Paulo', 'Belo Horizonte', 'Brasília'],
    c: 2
  },
  {
    p: 'Qual país criou o futebol moderno?',
    op: ['França', 'Itália', 'Espanha', 'Inglaterra'],
    c: 3
  },
  {
    p: 'Quem marcou o gol do título da Argentina em 2022?',
    op: ['Messi', 'Di María', 'Gonzalo Montiel', 'Lautaro Martínez'],
    c: 2  // Gonzalo Montiel — gol do pênalti decisivo
  },
  {
    p: 'Qual seleção venceu o primeiro título mundial em 1930?',
    op: ['Brasil', 'Argentina', 'Uruguai', 'Itália'],
    c: 2
  },
  {
    p: 'Com quantos anos Pelé ganhou sua primeira Copa do Mundo?',
    op: ['16 anos', '17 anos', '18 anos', '19 anos'],
    c: 1
  }
];

// Estado do quiz
let indiceAtual    = 0;
let totalAcertos   = 0;
let totalErros     = 0;
let respondeu      = false;
let quizIniciado   = false;

function gerenciarQuiz() {
  if (!quizIniciado) {
    // Começa do zero
    indiceAtual   = 0;
    totalAcertos  = 0;
    totalErros    = 0;
    respondeu     = false;
    quizIniciado  = true;
    atualizarPlacar();
    mostrarPergunta(indiceAtual);
    document.getElementById('btn-quiz').textContent = 'Próxima →';
    return;
  }

  if (respondeu) {
    // Avança para próxima pergunta
    indiceAtual++;
    if (indiceAtual < perguntasQuiz.length) {
      mostrarPergunta(indiceAtual);
      respondeu = false;
      document.getElementById('btn-quiz').textContent = 'Próxima →';
    } else {
      // Fim do quiz
      mostrarResultadoFinal();
    }
  }
  // Se não respondeu ainda, não faz nada
}

function mostrarPergunta(i) {
  const dados = perguntasQuiz[i];
  document.getElementById('quiz-texto').textContent = (i + 1) + '. ' + dados.p;

  const feedback = document.getElementById('quiz-feedback');
  feedback.classList.add('oculto');
  feedback.className = 'quiz-feedback oculto';

  const container = document.getElementById('quiz-opcoes');
  container.innerHTML = '';

  dados.op.forEach(function(opcao, idx) {
    const btn = document.createElement('button');
    btn.textContent = opcao;
    btn.onclick = function() {
      responder(idx, dados.c, container);
    };
    container.appendChild(btn);
  });

  atualizarPlacar();
}

function responder(escolha, correta, container) {
  if (respondeu) return; // impede duplo clique
  respondeu = true;

  // Desativa todos os botões
  const botoes = container.querySelectorAll('button');
  botoes.forEach(function(b) { b.disabled = true; });

  // Marca certa e errada
  botoes[correta].classList.add('opcao-certa');

  const feedback = document.getElementById('quiz-feedback');
  if (escolha === correta) {
    totalAcertos++;
    feedback.textContent = '✅ Correto! Muito bem!';
    feedback.classList.remove('oculto', 'errado');
    feedback.classList.add('certo');
  } else {
    totalErros++;
    botoes[escolha].classList.add('opcao-errada');
    feedback.textContent = '❌ Errado! A resposta certa era: ' + perguntasQuiz[indiceAtual].op[correta];
    feedback.classList.remove('oculto', 'certo');
    feedback.classList.add('errado');
  }

  feedback.classList.remove('oculto');
  atualizarPlacar();

  // Muda o texto do botão
  if (indiceAtual === perguntasQuiz.length - 1) {
    document.getElementById('btn-quiz').textContent = 'Ver resultado 🏆';
  }
}

function atualizarPlacar() {
  document.getElementById('acertos').textContent      = totalAcertos;
  document.getElementById('erros').textContent        = totalErros;
  document.getElementById('num-pergunta').textContent = quizIniciado ? (indiceAtual + 1) : '0';
}

function mostrarResultadoFinal() {
  const porcentagem = Math.round((totalAcertos / perguntasQuiz.length) * 100);
  let emoji, mensagem;

  if (porcentagem === 100) {
    emoji    = '🏆';
    mensagem = 'Perfeito! Você é um craque em história das Copas!';
  } else if (porcentagem >= 75) {
    emoji    = '⭐';
    mensagem = 'Muito bom! Você manja bastante do assunto!';
  } else if (porcentagem >= 50) {
    emoji    = '👍';
    mensagem = 'Não foi mal! Mas ainda tem muito para aprender.';
  } else {
    emoji    = '📚';
    mensagem = 'Hora de estudar mais sobre as Copas do Mundo!';
  }

  document.getElementById('quiz-texto').textContent =
    emoji + ' Fim do quiz! Você acertou ' + totalAcertos + ' de ' + perguntasQuiz.length + ' perguntas (' + porcentagem + '%)';

  document.getElementById('quiz-opcoes').innerHTML = '';

  const feedback = document.getElementById('quiz-feedback');
  feedback.textContent = mensagem;
  feedback.classList.remove('oculto', 'errado');
  feedback.classList.add('certo');

  document.getElementById('btn-quiz').textContent = 'Jogar novamente ↻';
  quizIniciado = false;
}


// -----------------------------------------------
// 6. FORMULÁRIO DE CONTATO
// -----------------------------------------------

function enviarForm(ev) {
  // Impede o envio real (recarregaria a página)
  ev.preventDefault();

  const nome     = document.getElementById('nome').value.trim();
  const email    = document.getElementById('email').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();

  if (!nome || !email || !mensagem) {
    alert('Preencha todos os campos obrigatórios!');
    return;
  }

  // Simula envio (em um projeto real, aqui enviaria para um servidor)
  console.log('Formulário:', { nome, email, mensagem });

  document.getElementById('form-contato').classList.add('oculto');
  document.getElementById('msg-ok').classList.remove('oculto');

  // Reseta após 5 segundos
  setTimeout(function() {
    document.getElementById('form-contato').reset();
    document.getElementById('form-contato').classList.remove('oculto');
    document.getElementById('msg-ok').classList.add('oculto');
  }, 5000);
}


// -----------------------------------------------
// 7. MENU — DESTAQUE DO LINK DA SEÇÃO ATUAL
// -----------------------------------------------

window.addEventListener('scroll', function() {
  const secoes = document.querySelectorAll('section[id]');
  const links  = document.querySelectorAll('.menu a');
  let atual    = '';

  secoes.forEach(function(s) {
    if (window.scrollY >= s.offsetTop - 100) {
      atual = s.id;
    }
  });

  links.forEach(function(l) {
    l.classList.remove('ativo');
    if (l.getAttribute('href') === '#' + atual) {
      l.classList.add('ativo');
    }
  });
});
