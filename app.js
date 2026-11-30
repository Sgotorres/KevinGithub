const STORAGE_KEY = 'kevin_git_guide_progress_v1';

const PHASES = [
  {
    phase: 1,
    title: 'FASE 1: Iniciar o clonar el proyecto',
    steps: [
      {
        id: 'step-1',
        title: '1. Crear o descargar repositorio',
        note: 'Opción A: desde cero en tu PC (verifica con git status que diga "On branch main"). Opción B: clonar desde GitHub (verifica con git remote -v que aparezca origin).',
        commands: [
          { label: 'Opción A — Iniciar desde cero', code: 'git init' },
          { label: 'Opción A — Verificar estado', code: 'git status' },
          { label: 'Opción B — Clonar desde GitHub', code: 'git clone <URL_DEL_REPOSITORIO>' },
          { label: 'Opción B — Entrar y verificar remoto', code: 'cd nombre-de-la-carpeta && git remote -v' }
        ]
      },
      {
        id: 'step-2',
        title: '2. Renombrar rama principal a master (si lo piden)',
        note: 'Verifica con git branch que el asterisco * esté en master.',
        note: "pruebañññññññññññññññ",
        commands: [
          { label: 'Renombrar main a master', code: 'git branch -m main master' },
          { label: 'Verificar rama actual', code: 'git branch' }
        ]
      },
      {
        id: 'step-3',
        title: '3. Primer Commit (obligatorio si usaste git init)',
        note: 'Si clonaste el repo, salta al paso 4. Si usaste git init, crea un archivo inicial y guárdalo antes de crear ramas.',
        commands: [
          { label: 'Preparar todos los archivos', code: 'git add .' },
          { label: 'Crear el primer commit', code: 'git commit -m "Commit inicial"' }
        ]
      },
      {
        id: 'step-4',
        title: '4. Conectar tu PC con GitHub (solo si usaste git init)',
        note: 'Crea un repo nuevo y VACÍO en GitHub (sin README ni .gitignore) y copia su URL .git.',
        commands: [
          { label: 'Conectar repositorio remoto', code: 'git remote add origin <URL_DEL_REPOSITORIO>' },
          { label: 'Subir rama principal', code: 'git push -u origin master' }
        ]
      }
    ]
  },
  {
    phase: 2,
    title: 'FASE 2: Crear y moverse entre ramas',
    steps: [
      {
        id: 'step-5',
        title: '5. Crear una rama nueva y entrar a ella',
        note: 'Verifica con git status que diga "On branch nombre-rama".',
        commands: [
          { label: 'Paso por paso', code: 'git branch nombre-rama\ngit switch nombre-rama' },
          { label: 'Atajo rápido (crea y entra en 1 paso)', code: 'git switch -c nombre-rama' }
        ]
      },
      {
        id: 'step-6',
        title: '6. Atajos para cambiar entre ramas',
        note: 'Usa git switch para moverte rápido sin perder el ritmo.',
        commands: [
          { label: 'Ir a rama principal', code: 'git switch master' },
          { label: 'Ir a otra rama', code: 'git switch otra-rama' },
          { label: 'Volver a la rama anterior', code: 'git switch -' }
        ]
      }
    ]
  },
  {
    phase: 3,
    title: 'FASE 3: Commit, anclar Issue y subir cambios',
    steps: [
      {
        id: 'step-7',
        title: '7. Hacer Commit y anclar un Issue',
        note: 'Asegúrate con git status de NO estar en master/main. Palabras clave que cierran el Issue al unir el PR: Closes #1, Fixes #1 o Resolves #1.',
        commands: [
          { label: 'Preparar cambios', code: 'git add .' },
          { label: 'Commit enlazado al Issue #1', code: 'git commit -m "Descripción del cambio. Closes #1"' }
        ]
      },
      {
        id: 'step-8',
        title: '8. Subir tu rama a GitHub (Push)',
        note: 'Las próximas veces en esa misma rama solo escribes git push.',
        commands: [
          { label: 'Primer push de la rama', code: 'git push -u origin nombre-rama' },
          { label: 'Siguientes pushes en la misma rama', code: 'git push' }
        ]
      }
    ]
  },
  {
    phase: 4,
    title: 'FASE 4: Pull Request (PR) y descargar cambios',
    steps: [
      {
        id: 'step-9',
        title: '9. Crear y aprobar Pull Request (anclado al Issue)',
        note: 'En GitHub: Compare & pull request -> revisa base: master <- compare: nombre-rama -> verifica el Issue en Development -> Create pull request -> Merge pull request -> Confirm merge.',
        commands: [
          { label: 'Desde VS Code (extensión GitHub Pull Requests)', code: 'Notificación "Create Pull Request" -> "Create"' }
        ]
      },
      {
        id: 'step-10',
        title: '10. Descargar cambios nuevos de compañeros a tu PC',
        note: 'Elige según si los cambios ya están en master/main o en una rama nueva de un compañero.',
        commands: [
          { label: 'Si ya se unieron a master', code: 'git switch master\ngit pull origin master' },
          { label: 'Si están en una rama nueva de un compañero', code: 'git fetch origin\ngit switch rama-companero' }
        ]
      }
    ]
  },
  {
    phase: 5,
    title: 'FASE 5: Provocar y solucionar un conflicto',
    steps: [
      {
        id: 'step-11',
        title: '11. Provocar el conflicto (editar la MISMA línea en 2 ramas)',
        note: 'Edita la línea 1 de un archivo (ej. README.md) en master, luego crea una rama desde HEAD~1, edita la misma línea y fusiona.',
        commands: [
          { label: '1) Editar línea 1 en master y hacer commit', code: 'git switch master\ngit add .\ngit commit -m "Cambio en linea 1 desde master"' },
          { label: '2) Crear rama desde el commit anterior', code: 'git checkout -b rama-conflicto HEAD~1' },
          { label: '3) Editar línea 1 en rama-conflicto y hacer commit', code: 'git add .\ngit commit -m "Cambio en linea 1 desde rama-conflicto"' },
          { label: '4) Volver a master y disparar CONFLICT', code: 'git switch master\ngit merge rama-conflicto' }
        ]
      },
      {
        id: 'step-12',
        title: '12. Solucionar el conflicto y subirlo',
        note: 'En VS Code elige Accept Current / Incoming / Both Changes (o borra marcas <<<<<<<, =======, >>>>>>>), guarda con Ctrl+S y confirma.',
        commands: [
          { label: 'Confirmar solución y subir a GitHub', code: 'git add .\ngit commit -m "Conflicto resuelto"\ngit push origin master' }
        ]
      }
    ]
  }
];

const QUIZ_BANK = [
  {
    phase: 'Fase 1 · Paso 1A',
    question: '"Acabas de crear una carpeta vacía en tu PC. ¿Con qué comando inicias un repositorio Git desde cero?"',
    context: 'Evaluación: creación de repositorio local.',
    answers: ['git init'],
    hint: 'Empieza por git in...'
  },
  {
    phase: 'Fase 1 · Paso 1A',
    question: '"¿Cómo verificas ahora el estado del repo para confirmar que dice On branch main?"',
    context: 'Evaluación: comprobar estado y rama actual.',
    answers: ['git status'],
    hint: 'git st...'
  },
  {
    phase: 'Fase 1 · Paso 1B',
    question: '"Si en vez de crearlo desde cero tuvieras que descargar un repo existente de GitHub, ¿qué comando usas?"',
    context: 'Evaluación: escribe <URL_DEL_REPOSITORIO> o <URL> al final.',
    answers: ['git clone <URL_DEL_REPOSITORIO>', 'git clone <URL>'],
    matchRegex: /^git\s+clone\s+\S+$/i,
    hint: 'git clone <URL_DEL_REPOSITORIO>'
  },
  {
    phase: 'Fase 1 · Paso 2',
    question: '"Tu rama principal se llama main, pero te pidieron que se llame master. ¿Cómo la renombras?"',
    context: 'Evaluación: renombrar rama principal.',
    answers: ['git branch -m main master'],
    hint: 'Usa git branch con la bandera -m'
  },
  {
    phase: 'Fase 1 · Paso 3',
    question: '"Ya creaste tu archivo inicial. ¿Qué comando usas primero para preparar todos los archivos antes del commit?"',
    context: 'Evaluación: pasar cambios al área de preparación (staging).',
    answers: ['git add .', 'git add -A'],
    hint: 'git add seguido de un punto'
  },
  {
    phase: 'Fase 1 · Paso 3',
    question: '"Ahora guarda esos cambios con el mensaje Commit inicial. ¿Cuál es el comando?"',
    context: 'Evaluación: primer commit obligatorio tras git init.',
    answers: ['git commit -m "Commit inicial"'],
    matchRegex: /^git\s+commit\s+-m\s+["']commit\s+inicial["']$/i,
    hint: 'git commit -m "Commit inicial"'
  },
  {
    phase: 'Fase 1 · Paso 4',
    question: '"Ya creaste el repo vacío en GitHub. ¿Cómo conectas tu PC con ese repositorio remoto llamado origin?"',
    context: 'Evaluación: escribe <URL_DEL_REPOSITORIO> o <URL> al final.',
    answers: ['git remote add origin <URL_DEL_REPOSITORIO>', 'git remote add origin <URL>'],
    matchRegex: /^git\s+remote\s+add\s+origin\s+\S+$/i,
    hint: 'git remote add origin <URL_DEL_REPOSITORIO>'
  },
  {
    phase: 'Fase 1 · Paso 4',
    question: '"¿Cómo subes tu rama master a GitHub por primera vez dejándola vinculada?"',
    context: 'Evaluación: primer push de la rama principal.',
    answers: ['git push -u origin master'],
    hint: 'Usa -u origin master'
  },
  {
    phase: 'Fase 2 · Paso 5',
    question: '"No trabajes directo en master. Crea una rama llamada nombre-rama y entra a ella en UN solo comando."',
    context: 'Evaluación: atajo rápido para crear y cambiar de rama.',
    answers: ['git switch -c nombre-rama', 'git checkout -b nombre-rama'],
    hint: 'git switch -c nombre-rama'
  },
  {
    phase: 'Fase 2 · Paso 6',
    question: '"¿Cuál es el atajo para volver a la rama en la que estabas justo antes?"',
    context: 'Evaluación: moverse entre ramas rápido.',
    answers: ['git switch -'],
    hint: 'Un guion al final de git switch'
  },
  {
    phase: 'Fase 3 · Paso 7',
    question: '"Hiciste cambios en tu rama y ya hiciste git add . Ahora haz el commit cerrando el Issue #1."',
    context: 'Evaluación: usa Closes #1, Fixes #1 o Resolves #1 en el mensaje.',
    answers: ['git commit -m "Descripción del cambio. Closes #1"'],
    matchRegex: /^git\s+commit\s+-m\s+["'].*(closes|fixes|resolves)\s+#1.*["']$/i,
    hint: 'git commit -m "Tu cambio. Closes #1"'
  },
  {
    phase: 'Fase 3 · Paso 8',
    question: '"Sube tu rama nombre-rama a GitHub por primera vez para poder abrir el Pull Request."',
    context: 'Evaluación: push inicial de la rama de trabajo.',
    answers: ['git push -u origin nombre-rama'],
    hint: 'git push -u origin nombre-rama'
  },
  {
    phase: 'Fase 4 · Paso 10',
    question: '"Un compañero ya aprobó y unió su PR a master. Estando en master, ¿cómo descargas esos cambios a tu PC?"',
    context: 'Evaluación: actualizar tu rama principal local.',
    answers: ['git pull origin master', 'git pull'],
    hint: 'git pull origin master'
  },
  {
    phase: 'Fase 4 · Paso 10',
    question: '"Otro compañero subió una rama nueva que aún no está en master. ¿Qué comando traes primero antes de cambiar a su rama?"',
    context: 'Evaluación: descargar referencias remotas sin fusionar.',
    answers: ['git fetch origin', 'git fetch'],
    hint: 'git fetch origin'
  },
  {
    phase: 'Fase 5 · Paso 11',
    question: '"Vamos a provocar un conflicto. Ya hiciste un cambio en master; ahora crea rama-conflicto desde el commit anterior."',
    context: 'Evaluación: simular desactualización usando HEAD~1.',
    answers: ['git checkout -b rama-conflicto HEAD~1'],
    hint: 'git checkout -b rama-conflicto HEAD~1'
  },
  {
    phase: 'Fase 5 · Paso 11',
    question: '"Ya editaste la línea 1 en ambas ramas y volviste a master. ¿Qué comando ejecutas para disparar el CONFLICT?"',
    context: 'Evaluación: intentar fusionar rama-conflicto en master.',
    answers: ['git merge rama-conflicto'],
    hint: 'git merge rama-conflicto'
  },
  {
    phase: 'Fase 5 · Paso 12',
    question: '"Ya resolviste el conflicto en VS Code, guardaste e hiciste git add . ¿Con qué comando confirmas el commit de solución?"',
    context: 'Evaluación: confirmar la resolución del conflicto.',
    answers: ['git commit -m "Conflicto resuelto"'],
    matchRegex: /^git\s+commit\s+-m\s+["'].+["']$/i,
    hint: 'git commit -m "Conflicto resuelto"'
  },
  {
    phase: 'Fase 5 · Paso 12',
    question: '"Último paso de la evaluación: sube la rama master ya corregida a GitHub."',
    context: 'Evaluación: subir solución del conflicto.',
    answers: ['git push origin master', 'git push'],
    hint: 'git push origin master'
  }
];

// Estado
let completedSteps = loadCompletedSteps();
let activePhaseFilter = 'all';
let searchQuery = '';
let quizIndex = 0;
let quizScore = 0;
let quizAttempts = 0;
let quizAnsweredCurrent = false;

// DOM
const btnModeGuide = document.getElementById('btn-mode-guide');
const btnModeQuiz = document.getElementById('btn-mode-quiz');
const viewGuide = document.getElementById('view-guide');
const viewQuiz = document.getElementById('view-quiz');
const phasesContainer = document.getElementById('phases-container');
const searchInput = document.getElementById('search-input');
const phaseFilters = document.getElementById('phase-filters');
const progressText = document.getElementById('progress-text');
const progressFill = document.getElementById('progress-fill');
const progressTrack = document.getElementById('progress-track');
const btnResetProgress = document.getElementById('btn-reset-progress');

// Quiz DOM
const quizPhaseBadge = document.getElementById('quiz-phase-badge');
const quizStepCounter = document.getElementById('quiz-step-counter');
const quizScoreValue = document.getElementById('quiz-score-value');
const quizTotalValue = document.getElementById('quiz-total-value');
const quizQuestion = document.getElementById('quiz-question');
const quizContext = document.getElementById('quiz-context');
const quizForm = document.getElementById('quiz-form');
const quizInput = document.getElementById('quiz-input');
const quizFeedback = document.getElementById('quiz-feedback');
const btnQuizHint = document.getElementById('btn-quiz-hint');
const btnQuizShow = document.getElementById('btn-quiz-show');
const btnQuizNext = document.getElementById('btn-quiz-next');
const btnQuizRestart = document.getElementById('btn-quiz-restart');

function loadCompletedSteps() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

function saveCompletedSteps() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...completedSteps]));
}

function getTotalSteps() {
  return PHASES.reduce((acc, p) => acc + p.steps.length, 0);
}

function updateProgressBar() {
  const total = getTotalSteps();
  const done = completedSteps.size;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  progressText.textContent = `${done} de ${total} pasos completados (${pct}%)`;
  progressFill.style.width = `${pct}%`;
  progressTrack.setAttribute('aria-valuenow', String(pct));
}

function renderGuide() {
  const query = searchQuery.trim().toLowerCase();
  phasesContainer.innerHTML = '';

  let renderedCount = 0;

  PHASES.forEach((phaseObj) => {
    if (activePhaseFilter !== 'all' && String(phaseObj.phase) !== activePhaseFilter) {
      return;
    }

    const matchingSteps = phaseObj.steps.filter((step) => {
      if (!query) return true;
      const inTitle = step.title.toLowerCase().includes(query);
      const inNote = step.note.toLowerCase().includes(query);
      const inCommands = step.commands.some(
        (c) => c.label.toLowerCase().includes(query) || c.code.toLowerCase().includes(query)
      );
      return inTitle || inNote || inCommands;
    });

    if (matchingSteps.length === 0) return;
    renderedCount += matchingSteps.length;

    const group = document.createElement('section');
    group.className = 'phase-group';

    const heading = document.createElement('h2');
    heading.className = 'phase-title';
    heading.textContent = phaseObj.title;
    group.appendChild(heading);

    matchingSteps.forEach((step) => {
      const isDone = completedSteps.has(step.id);
      const card = document.createElement('article');
      card.className = `step-card${isDone ? ' completed' : ''}`;

      const header = document.createElement('div');
      header.className = 'step-header';

      const label = document.createElement('label');
      label.className = 'step-check-label';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'step-checkbox';
      checkbox.checked = isDone;
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
          completedSteps.add(step.id);
        } else {
          completedSteps.delete(step.id);
        }
        saveCompletedSteps();
        updateProgressBar();
        card.classList.toggle('completed', checkbox.checked);
      });

      const titleWrap = document.createElement('div');
      const titleEl = document.createElement('h3');
      titleEl.className = 'step-title';
      titleEl.textContent = step.title;

      const noteEl = document.createElement('p');
      noteEl.className = 'step-note';
      noteEl.textContent = step.note;

      titleWrap.appendChild(titleEl);
      titleWrap.appendChild(noteEl);
      label.appendChild(checkbox);
      label.appendChild(titleWrap);
      header.appendChild(label);
      card.appendChild(header);

      const cmdList = document.createElement('div');
      cmdList.className = 'commands-list';

      step.commands.forEach((cmd) => {
        const block = document.createElement('div');
        block.className = 'command-block';

        const info = document.createElement('div');
        info.className = 'command-info';

        const cmdLabel = document.createElement('span');
        cmdLabel.className = 'command-label';
        cmdLabel.textContent = cmd.label;

        const codeEl = document.createElement('code');
        codeEl.className = 'command-code';
        codeEl.textContent = cmd.code;

        info.appendChild(cmdLabel);
        info.appendChild(codeEl);

        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'btn-copy';
        copyBtn.textContent = 'Copiar';
        copyBtn.addEventListener('click', () => copyCommand(cmd.code, copyBtn));

        block.appendChild(info);
        block.appendChild(copyBtn);
        cmdList.appendChild(block);
      });

      card.appendChild(cmdList);
      group.appendChild(card);
    });

    phasesContainer.appendChild(group);
  });

  if (renderedCount === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = 'No se encontraron pasos o comandos con ese filtro.';
    phasesContainer.appendChild(empty);
  }
}

async function copyCommand(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    const original = button.textContent;
    button.textContent = '¡Copiado!';
    button.classList.add('copied');
    setTimeout(() => {
      button.textContent = original;
      button.classList.remove('copied');
    }, 1400);
  } catch {
    button.textContent = 'Error';
  }
}

function switchMode(mode) {
  const isGuide = mode === 'guide';
  btnModeGuide.classList.toggle('active', isGuide);
  btnModeQuiz.classList.toggle('active', !isGuide);
  viewGuide.classList.toggle('hidden', !isGuide);
  viewQuiz.classList.toggle('hidden', isGuide);
  if (!isGuide) {
    quizInput.focus();
  }
}

function normalizeCmd(str) {
  return str.trim().replace(/\s+/g, ' ');
}

function renderQuizQuestion() {
  const item = QUIZ_BANK[quizIndex];
  quizPhaseBadge.textContent = item.phase;
  quizStepCounter.textContent = `Pregunta ${quizIndex + 1} de ${QUIZ_BANK.length}`;
  quizQuestion.textContent = item.question;
  quizContext.textContent = item.context;
  quizScoreValue.textContent = String(quizScore);
  quizTotalValue.textContent = String(quizAttempts);
  quizInput.value = '';
  quizFeedback.className = 'quiz-feedback hidden';
  quizFeedback.textContent = '';
  quizAnsweredCurrent = false;
  btnQuizNext.textContent = quizIndex === QUIZ_BANK.length - 1 ? 'Ver resultado final' : 'Siguiente pregunta';
}

function showQuizFeedback(type, message) {
  quizFeedback.className = `quiz-feedback ${type}`;
  quizFeedback.textContent = message;
}

// Eventos
btnModeGuide.addEventListener('click', () => switchMode('guide'));
btnModeQuiz.addEventListener('click', () => switchMode('quiz'));

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderGuide();
});

phaseFilters.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-chip');
  if (!btn) return;
  activePhaseFilter = btn.dataset.phase;
  phaseFilters.querySelectorAll('.filter-chip').forEach((el) => {
    el.classList.toggle('active', el === btn);
  });
  renderGuide();
});

btnResetProgress.addEventListener('click', () => {
  completedSteps.clear();
  saveCompletedSteps();
  updateProgressBar();
  renderGuide();
});

quizForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const item = QUIZ_BANK[quizIndex];
  const userCmd = normalizeCmd(quizInput.value);
  if (!userCmd) return;

  const isExact = item.answers.some((ans) => normalizeCmd(ans).toLowerCase() === userCmd.toLowerCase());
  const isRegex = item.matchRegex ? item.matchRegex.test(userCmd) : false;

  if (!quizAnsweredCurrent) {
    quizAttempts += 1;
    quizAnsweredCurrent = true;
    if (isExact || isRegex) {
      quizScore += 1;
    }
    quizScoreValue.textContent = String(quizScore);
    quizTotalValue.textContent = String(quizAttempts);
  }

  if (isExact || isRegex) {
    showQuizFeedback('ok', `¡Correcto! Comando válido: ${userCmd}`);
  } else {
    showQuizFeedback('err', `Casi. Respuesta esperada: ${item.answers[0]}`);
  }
});

btnQuizHint.addEventListener('click', () => {
  const item = QUIZ_BANK[quizIndex];
  showQuizFeedback('hint', `Pista: ${item.hint}`);
});

btnQuizShow.addEventListener('click', () => {
  const item = QUIZ_BANK[quizIndex];
  if (!quizAnsweredCurrent) {
    quizAttempts += 1;
    quizAnsweredCurrent = true;
    quizTotalValue.textContent = String(quizAttempts);
  }
  showQuizFeedback('hint', `Respuesta: ${item.answers[0]}`);
});

btnQuizNext.addEventListener('click', () => {
  if (quizIndex === QUIZ_BANK.length - 1) {
    showQuizFeedback(
      'ok',
      `¡Evaluación terminada! Obtuviste ${quizScore} aciertos de ${QUIZ_BANK.length} preguntas. Pulsa "Reiniciar evaluación" para repetirla.`
    );
    return;
  }
  quizIndex += 1;
  renderQuizQuestion();
  quizInput.focus();
});

btnQuizRestart.addEventListener('click', () => {
  quizIndex = 0;
  quizScore = 0;
  quizAttempts = 0;
  renderQuizQuestion();
  quizInput.focus();
});

// Inicializar
updateProgressBar();
renderGuide();
renderQuizQuestion();
