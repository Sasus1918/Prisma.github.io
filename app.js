// Datos de la aplicación PRISMA
const PRISMA_DATA = {
  questions: {
    express: [
      {"id": 1, "text": "Cuando estudio, prefiero usar colores y resaltadores para organizar la información", "vak": "visual", "kolb": "asimilador", "gardner": "espacial", "honey": "reflexivo"},
      {"id": 2, "text": "Aprendo mejor cuando puedo hablar sobre lo que estoy estudiando", "vak": "auditivo", "kolb": "divergente", "gardner": "lingüística", "honey": "activo"},
      {"id": 3, "text": "Me gusta hacer experimentos y actividades prácticas para entender conceptos", "vak": "kinestésico", "kolb": "acomodador", "gardner": "corporal", "honey": "pragmático"},
      {"id": 4, "text": "Prefiero ver diagramas y gráficos antes que leer texto extenso", "vak": "visual", "kolb": "convergente", "gardner": "espacial", "honey": "teórico"},
      {"id": 5, "text": "Disfruto escuchando música mientras estudio", "vak": "auditivo", "kolb": "divergente", "gardner": "musical", "honey": "reflexivo"},
      {"id": 6, "text": "Necesito moverme o caminar cuando estoy pensando en algo difícil", "vak": "kinestésico", "kolb": "acomodador", "gardner": "corporal", "honey": "activo"},
      {"id": 7, "text": "Me es más fácil recordar caras que nombres", "vak": "visual", "kolb": "asimilador", "gardner": "espacial", "honey": "reflexivo"},
      {"id": 8, "text": "Cuando explico algo, uso muchos gestos con las manos", "vak": "kinestésico", "kolb": "divergente", "gardner": "corporal", "honey": "activo"},
      {"id": 9, "text": "Prefiero las instrucciones verbales a las escritas", "vak": "auditivo", "kolb": "acomodador", "gardner": "lingüística", "honey": "pragmático"},
      {"id": 10, "text": "Me gusta organizar mis ideas en mapas mentales o esquemas", "vak": "visual", "kolb": "asimilador", "gardner": "espacial", "honey": "teórico"},
      {"id": 11, "text": "Aprendo mejor cuando trabajo en grupo y puedo discutir ideas", "vak": "auditivo", "kolb": "divergente", "gardner": "interpersonal", "honey": "activo"},
      {"id": 12, "text": "Prefiero tocar y manipular objetos para entender cómo funcionan", "vak": "kinestésico", "kolb": "convergente", "gardner": "corporal", "honey": "pragmático"},
      {"id": 13, "text": "Me resulta fácil seguir instrucciones que incluyen dibujos o diagramas", "vak": "visual", "kolb": "convergente", "gardner": "espacial", "honey": "teórico"},
      {"id": 14, "text": "Disfruto cantando o tarareando mientras hago tareas", "vak": "auditivo", "kolb": "acomodador", "gardner": "musical", "honey": "reflexivo"},
      {"id": 15, "text": "Me gusta escribir y tomar notas a mano mientras estudio", "vak": "kinestésico", "kolb": "asimilador", "gardner": "lingüística", "honey": "reflexivo"},
      {"id": 16, "text": "Prefiero ver videos educativos antes que leer libros", "vak": "visual", "kolb": "divergente", "gardner": "espacial", "honey": "activo"},
      {"id": 17, "text": "Me concentro mejor cuando hay un ruido de fondo suave", "vak": "auditivo", "kolb": "asimilador", "gardner": "musical", "honey": "reflexivo"},
      {"id": 18, "text": "Aprendo mejor cuando puedo practicar inmediatamente lo que estudio", "vak": "kinestésico", "kolb": "convergente", "gardner": "corporal", "honey": "pragmático"},
      {"id": 19, "text": "Me gusta usar colores diferentes para cada materia o tema", "vak": "visual", "kolb": "asimilador", "gardner": "espacial", "honey": "teórico"},
      {"id": 20, "text": "Prefiero estudiar solo y en silencio", "vak": "visual", "kolb": "asimilador", "gardner": "intrapersonal", "honey": "reflexivo"},
      {"id": 21, "text": "Me gusta explicar cosas a otros para entenderlas mejor", "vak": "auditivo", "kolb": "divergente", "gardner": "interpersonal", "honey": "activo"},
      {"id": 22, "text": "Uso mis dedos para contar o hacer cálculos", "vak": "kinestésico", "kolb": "convergente", "gardner": "lógico", "honey": "pragmático"},
      {"id": 23, "text": "Recuerdo mejor las cosas cuando las veo escritas", "vak": "visual", "kolb": "asimilador", "gardner": "lingüística", "honey": "teórico"},
      {"id": 24, "text": "Me gusta escuchar podcasts o audiolibros", "vak": "auditivo", "kolb": "asimilador", "gardner": "lingüística", "honey": "reflexivo"},
      {"id": 25, "text": "Prefiero hacer ejercicios físicos para desestresarme", "vak": "kinestésico", "kolb": "acomodador", "gardner": "corporal", "honey": "activo"},
      {"id": 26, "text": "Me gustan los rompecabezas y problemas lógicos", "vak": "visual", "kolb": "convergente", "gardner": "lógico", "honey": "teórico"},
      {"id": 27, "text": "Aprendo mejor cuando puedo hacer preguntas en voz alta", "vak": "auditivo", "kolb": "divergente", "gardner": "lingüística", "honey": "activo"},
      {"id": 28, "text": "Me gusta construir modelos o hacer manualidades", "vak": "kinestésico", "kolb": "convergente", "gardner": "espacial", "honey": "pragmático"},
      {"id": 29, "text": "Prefiero las presentaciones con muchas imágenes y poco texto", "vak": "visual", "kolb": "divergente", "gardner": "espacial", "honey": "activo"},
      {"id": 30, "text": "Me concentro mejor cuando puedo repetir información en voz alta", "vak": "auditivo", "kolb": "asimilador", "gardner": "lingüística", "honey": "reflexivo"}
    ],
    detailed: [
      {"id": 31, "text": "Disfruto clasificando objetos por formas, colores o texturas", "vak": "visual", "kolb": "asimilador", "gardner": "naturalista", "honey": "teórico"},
      {"id": 32, "text": "Me gusta analizar los ritmos en la música o la poesía", "vak": "auditivo", "kolb": "convergente", "gardner": "musical", "honey": "teórico"},
      {"id": 33, "text": "Aprendo mejor cuando puedo usar mi cuerpo y mis manos", "vak": "kinestésico", "kolb": "acomodador", "gardner": "corporal", "honey": "pragmático"},
      {"id": 34, "text": "Me gusta observar patrones en la naturaleza", "vak": "visual", "kolb": "asimilador", "gardner": "naturalista", "honey": "reflexivo"},
      {"id": 35, "text": "Disfruto componiendo canciones o ritmos", "vak": "auditivo", "kolb": "divergente", "gardner": "musical", "honey": "activo"},
      {"id": 36, "text": "Me gusta bailar o hacer actividades que requieren coordinación", "vak": "kinestésico", "kolb": "divergente", "gardner": "corporal", "honey": "activo"},
      {"id": 37, "text": "Prefiero usar gráficos y tablas para organizar datos", "vak": "visual", "kolb": "convergente", "gardner": "lógico", "honey": "teórico"},
      {"id": 38, "text": "Me gusta escuchar diferentes acentos y dialectos", "vak": "auditivo", "kolb": "divergente", "gardner": "lingüística", "honey": "reflexivo"},
      {"id": 39, "text": "Aprendo mejor cuando puedo experimentar con materiales", "vak": "kinestésico", "kolb": "convergente", "gardner": "naturalista", "honey": "pragmático"},
      {"id": 40, "text": "Me gusta crear presentaciones visualmente atractivas", "vak": "visual", "kolb": "divergente", "gardner": "espacial", "honey": "activo"},
      {"id": 41, "text": "Disfruto imitando sonidos o voces de otras personas", "vak": "auditivo", "kolb": "acomodador", "gardner": "musical", "honey": "activo"},
      {"id": 42, "text": "Me gusta hacer deportes que requieren precisión y técnica", "vak": "kinestésico", "kolb": "convergente", "gardner": "corporal", "honey": "teórico"},
      {"id": 43, "text": "Prefiero usar símbolos y códigos para tomar notas", "vak": "visual", "kolb": "asimilador", "gardner": "lógico", "honey": "teórico"},
      {"id": 44, "text": "Me gusta participar en debates y discusiones", "vak": "auditivo", "kolb": "divergente", "gardner": "interpersonal", "honey": "activo"},
      {"id": 45, "text": "Aprendo mejor cuando puedo tocar y sentir diferentes texturas", "vak": "kinestésico", "kolb": "asimilador", "gardner": "naturalista", "honey": "reflexivo"},
      {"id": 46, "text": "Me gusta diseñar espacios y organizar ambientes", "vak": "visual", "kolb": "convergente", "gardner": "espacial", "honey": "pragmático"},
      {"id": 47, "text": "Disfruto escuchando historias y narraciones", "vak": "auditivo", "kolb": "asimilador", "gardner": "lingüística", "honey": "reflexivo"},
      {"id": 48, "text": "Me gusta usar herramientas y construir cosas", "vak": "kinestésico", "kolb": "convergente", "gardner": "espacial", "honey": "pragmático"},
      {"id": 49, "text": "Prefiero estudiar con diagramas de flujo y esquemas", "vak": "visual", "kolb": "asimilador", "gardner": "lógico", "honey": "teórico"},
      {"id": 50, "text": "Me concentro mejor con música instrumental de fondo", "vak": "auditivo", "kolb": "asimilador", "gardner": "musical", "honey": "reflexivo"},
      {"id": 51, "text": "Aprendo mejor cuando puedo caminar mientras estudio", "vak": "kinestésico", "kolb": "acomodador", "gardner": "corporal", "honey": "activo"},
      {"id": 52, "text": "Me gusta crear mapas conceptuales coloridos", "vak": "visual", "kolb": "divergente", "gardner": "espacial", "honey": "activo"},
      {"id": 53, "text": "Disfruto memorizando canciones y poemas", "vak": "auditivo", "kolb": "asimilador", "gardner": "musical", "honey": "reflexivo"},
      {"id": 54, "text": "Me gusta hacer ejercicios que involucren movimiento repetitivo", "vak": "kinestésico", "kolb": "asimilador", "gardner": "corporal", "honey": "reflexivo"},
      {"id": 55, "text": "Prefiero usar calendarios visuales y cronogramas", "vak": "visual", "kolb": "convergente", "gardner": "lógico", "honey": "teórico"},
      {"id": 56, "text": "Me gusta grabar mis ideas y escucharlas después", "vak": "auditivo", "kolb": "divergente", "gardner": "intrapersonal", "honey": "reflexivo"},
      {"id": 57, "text": "Aprendo mejor cuando puedo escribir mientras escucho", "vak": "kinestésico", "kolb": "convergente", "gardner": "lingüística", "honey": "pragmático"},
      {"id": 58, "text": "Me gusta usar metáforas visuales para explicar conceptos", "vak": "visual", "kolb": "divergente", "gardner": "lingüística", "honey": "activo"},
      {"id": 59, "text": "Disfruto identificando sonidos en mi entorno", "vak": "auditivo", "kolb": "asimilador", "gardner": "naturalista", "honey": "reflexivo"},
      {"id": 60, "text": "Me gusta hacer pausas activas durante el estudio", "vak": "kinestésico", "kolb": "acomodador", "gardner": "corporal", "honey": "activo"},
      {"id": 61, "text": "Prefiero usar highlighters y marcadores de colores", "vak": "visual", "kolb": "asimilador", "gardner": "espacial", "honey": "reflexivo"},
      {"id": 62, "text": "Me gusta estudiar repitiendo información en voz alta", "vak": "auditivo", "kolb": "acomodador", "gardner": "lingüística", "honey": "activo"},
      {"id": 63, "text": "Aprendo mejor cuando puedo manipular objetos 3D", "vak": "kinestésico", "kolb": "convergente", "gardner": "espacial", "honey": "pragmático"},
      {"id": 64, "text": "Me gusta crear infografías para resumir información", "vak": "visual", "kolb": "convergente", "gardner": "espacial", "honey": "pragmático"},
      {"id": 65, "text": "Disfruto escuchando diferentes géneros musicales", "vak": "auditivo", "kolb": "divergente", "gardner": "musical", "honey": "activo"},
      {"id": 66, "text": "Me gusta hacer experimentos científicos prácticos", "vak": "kinestésico", "kolb": "convergente", "gardner": "naturalista", "honey": "pragmático"},
      {"id": 67, "text": "Prefiero usar códigos de colores para organizar información", "vak": "visual", "kolb": "asimilador", "gardner": "lógico", "honey": "teórico"},
      {"id": 68, "text": "Me concentro mejor escuchando sonidos de la naturaleza", "vak": "auditivo", "kolb": "asimilador", "gardner": "naturalista", "honey": "reflexivo"},
      {"id": 69, "text": "Aprendo mejor cuando puedo practicar con las manos", "vak": "kinestésico", "kolb": "acomodador", "gardner": "corporal", "honey": "pragmático"},
      {"id": 70, "text": "Me gusta reflexionar sobre mis propios procesos de pensamiento", "vak": "visual", "kolb": "asimilador", "gardner": "intrapersonal", "honey": "reflexivo"}
    ]
  },
  recommendations: {
    visual: {
      apps: [
        {"name": "MindMeister", "url": "https://www.mindmeister.com", "description": "Mapas mentales colaborativos"},
        {"name": "Canva", "url": "https://www.canva.com", "description": "Diseño gráfico y presentaciones"},
        {"name": "XMind", "url": "https://www.xmind.net", "description": "Software de mapas mentales"},
        {"name": "Prezi", "url": "https://prezi.com", "description": "Presentaciones dinámicas"},
        {"name": "Miro", "url": "https://miro.com", "description": "Pizarra digital colaborativa"}
      ],
      techniques: ["Mapas mentales", "Esquemas coloridos", "Diagramas", "Infografías", "Códigos de colores"],
      environment: "Espacio ordenado libre de distracciones visuales, buena iluminación natural o LED blanca, pizarra blanca o corcho para diagramas, colores organizados por categorías"
    },
    auditivo: {
      apps: [
        {"name": "Audacity", "url": "https://www.audacityteam.org", "description": "Editor de audio gratuito"},
        {"name": "Otter.ai", "url": "https://otter.ai", "description": "Transcripción automática"},
        {"name": "Speechify", "url": "https://speechify.com", "description": "Texto a voz avanzado"},
        {"name": "Spotify", "url": "https://spotify.com", "description": "Música para concentración"}
      ],
      techniques: ["Grabaciones de voz", "Discusiones grupales", "Música de fondo", "Repetición verbal", "Podcasts"],
      environment: "Ambiente con sonido controlado, música instrumental de fondo, reducción de ruidos distractores, audio de alta calidad"
    },
    kinestésico: {
      apps: [
        {"name": "Forest", "url": "https://forestapp.cc", "description": "Timer Pomodoro gamificado"},
        {"name": "Focus Plant", "url": "https://play.google.com/store/apps/details?id=com.shikudo.focus.google", "description": "Productividad con plantas virtuales"},
        {"name": "Be Focused", "url": "https://apps.apple.com/app/be-focused/id973134470", "description": "Timer Pomodoro simple"},
        {"name": "Brain.fm", "url": "https://brain.fm", "description": "Música neurocientífica"}
      ],
      techniques: ["Técnica Pomodoro", "Pausas activas", "Manipulación de objetos", "Experimentos prácticos", "Escritura a mano"],
      environment: "Espacio para moverse libremente, escritorio de pie alternativo, pelota de ejercicio como silla, objetos manipulables disponibles"
    }
  },
  profileTypes: {
    unimodal: "Tienes un estilo dominante claro que te caracteriza. Esto te permite especializarte profundamente en las estrategias que mejor funcionan para ti.",
    bimodal: "Combinas dos estilos de aprendizaje de manera equilibrada, lo que te da flexibilidad y múltiples enfoques para abordar diferentes tipos de contenido.",
    trimodal: "Tienes un perfil muy versátil que combina tres estilos, permitiéndote adaptarte a diversas situaciones de aprendizaje con gran facilidad.",
    multimodal: "Posees un perfil completamente equilibrado en todos los estilos, lo que te convierte en un aprendiz altamente adaptable y versátil."
  }
};

// Estado de la aplicación
let currentTest = null;
let currentQuestionIndex = 0;
let answers = {};
let studentName = '';
let testResults = {};
let charts = {};

// Elementos del DOM
const screens = {
  welcome: document.getElementById('welcome-screen'),
  test: document.getElementById('test-screen'),
  results: document.getElementById('results-screen')
};

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  // Asegurar que se muestre la pantalla de bienvenida por defecto
  hideLoadingOverlay();
  showScreen('welcome');
  setupEventListeners();
  loadSavedProgress();
}

function setupEventListeners() {
  console.log('Setting up event listeners...');
  
  // Botones de selección de test - usar event delegation para asegurar que funcione
  const testOptions = document.querySelectorAll('.test-option');
  testOptions.forEach((btn, index) => {
    console.log(`Setting up listener for test option ${index}:`, btn);
    btn.addEventListener('click', handleTestSelection, true);
    btn.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleTestSelection.call(this, e);
      }
    });
    // Asegurar que el botón sea focuseable
    btn.setAttribute('tabindex', '0');
  });

  // Navegación del test
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const finishBtn = document.getElementById('finish-btn');
  
  if (prevBtn) {
    prevBtn.addEventListener('click', previousQuestion, true);
    prevBtn.setAttribute('tabindex', '0');
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', nextQuestion, true);
    nextBtn.setAttribute('tabindex', '0');
  }
  if (finishBtn) {
    finishBtn.addEventListener('click', finishTest, true);
    finishBtn.setAttribute('tabindex', '0');
  }

  // Escala Likert - mejorar con event delegation
  const scaleContainer = document.querySelector('.scale-options');
  if (scaleContainer) {
    scaleContainer.addEventListener('click', function(e) {
      if (e.target.classList.contains('scale-btn')) {
        const value = parseInt(e.target.getAttribute('data-value'));
        selectAnswer(value);
      }
    });
  }
  
  // También configurar individualmente para asegurar accesibilidad
  document.querySelectorAll('.scale-btn').forEach(btn => {
    btn.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const value = parseInt(this.getAttribute('data-value'));
        selectAnswer(value);
      }
    });
    btn.setAttribute('tabindex', '0');
  });

  // Acciones de resultados
  const generatePdfBtn = document.getElementById('generate-pdf');
  const restartBtn = document.getElementById('restart-test');
  
  if (generatePdfBtn) {
    generatePdfBtn.addEventListener('click', generatePDF);
    generatePdfBtn.setAttribute('tabindex', '0');
  }
  if (restartBtn) {
    restartBtn.addEventListener('click', restartTest);
    restartBtn.setAttribute('tabindex', '0');
  }
}

function handleTestSelection(e) {
  console.log('Test selection triggered:', this);
  e.preventDefault();
  e.stopPropagation();
  
  const testType = this.getAttribute('data-type');
  const nameInput = document.getElementById('student-name');
  const name = nameInput ? nameInput.value.trim() : '';
  
  console.log('Test type:', testType, 'Name:', name);
  
  if (!name) {
    alert('Por favor, ingresa tu nombre antes de continuar.');
    if (nameInput) nameInput.focus();
    return;
  }
  
  startTest(testType, name);
}

function showScreen(screenName) {
  console.log('Showing screen:', screenName);
  Object.values(screens).forEach(screen => {
    if (screen) screen.classList.remove('active');
  });
  if (screens[screenName]) {
    screens[screenName].classList.add('active');
  }
}

function startTest(testType, name) {
  console.log('Starting test:', testType, 'for:', name);
  studentName = name;
  currentTest = testType;
  currentQuestionIndex = 0;
  answers = {};
  
  saveProgress();
  setupTest();
  showScreen('test');
}

function setupTest() {
  const questions = PRISMA_DATA.questions[currentTest];
  const totalQuestionsEl = document.getElementById('total-questions');
  if (totalQuestionsEl) {
    totalQuestionsEl.textContent = questions.length;
  }
  displayQuestion();
  updateProgress();
}

function displayQuestion() {
  console.log('Displaying question index:', currentQuestionIndex);
  const questions = PRISMA_DATA.questions[currentTest];
  
  if (!questions || currentQuestionIndex >= questions.length) {
    console.error('Invalid question index or questions array');
    return;
  }
  
  const question = questions[currentQuestionIndex];
  
  const questionTextEl = document.getElementById('question-text');
  const currentQuestionEl = document.getElementById('current-question');
  
  if (questionTextEl) questionTextEl.textContent = question.text;
  if (currentQuestionEl) currentQuestionEl.textContent = currentQuestionIndex + 1;
  
  // Limpiar selección anterior
  document.querySelectorAll('.scale-btn').forEach(btn => {
    btn.classList.remove('selected');
  });
  
  // Mostrar respuesta guardada si existe
  if (answers[question.id]) {
    const selectedBtn = document.querySelector(`[data-value="${answers[question.id]}"]`);
    if (selectedBtn) selectedBtn.classList.add('selected');
  }
  
  // Actualizar navegación
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const finishBtn = document.getElementById('finish-btn');
  
  if (prevBtn) {
    prevBtn.style.display = currentQuestionIndex === 0 ? 'none' : 'block';
  }
  
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  if (nextBtn) {
    nextBtn.style.display = isLastQuestion ? 'none' : 'block';
  }
  if (finishBtn) {
    finishBtn.style.display = isLastQuestion ? 'block' : 'none';
  }
  
  console.log('Question displayed successfully');
}

function selectAnswer(value) {
  console.log('Answer selected:', value);
  const questions = PRISMA_DATA.questions[currentTest];
  const question = questions[currentQuestionIndex];
  
  answers[question.id] = value;
  
  // Actualizar UI
  document.querySelectorAll('.scale-btn').forEach(btn => {
    btn.classList.remove('selected');
  });
  const selectedBtn = document.querySelector(`[data-value="${value}"]`);
  if (selectedBtn) selectedBtn.classList.add('selected');
  
  saveProgress();
}

function nextQuestion() {
  console.log('Next question clicked, current index:', currentQuestionIndex);
  const questions = PRISMA_DATA.questions[currentTest];
  
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    console.log('Moving to question index:', currentQuestionIndex);
    displayQuestion();
    updateProgress();
  } else {
    console.log('Already at last question');
  }
}

function previousQuestion() {
  console.log('Previous question clicked, current index:', currentQuestionIndex);
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    console.log('Moving to question index:', currentQuestionIndex);
    displayQuestion();
    updateProgress();
  } else {
    console.log('Already at first question');
  }
}

function updateProgress() {
  const questions = PRISMA_DATA.questions[currentTest];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  
  const progressTextEl = document.querySelector('.progress-text');
  if (progressTextEl) {
    progressTextEl.textContent = Math.round(progress) + '%';
  }
  
  const circle = document.querySelector('.progress-ring-circle');
  if (circle) {
    const circumference = 2 * Math.PI * 26; // r = 26
    const offset = circumference - (progress / 100) * circumference;
    circle.style.strokeDashoffset = offset;
  }
}

function finishTest() {
  console.log('Finishing test...');
  const questions = PRISMA_DATA.questions[currentTest];
  const answeredQuestions = questions.filter(q => answers[q.id]).length;
  
  if (answeredQuestions < questions.length) {
    if (!confirm(`Has respondido ${answeredQuestions} de ${questions.length} preguntas. ¿Quieres continuar con las respuestas incompletas?`)) {
      return;
    }
  }
  
  showLoadingOverlay();
  
  setTimeout(() => {
    try {
      calculateResults();
      displayResults();
      hideLoadingOverlay();
      showScreen('results');
    } catch (error) {
      console.error('Error processing results:', error);
      hideLoadingOverlay();
      alert('Hubo un error procesando los resultados. Por favor, intenta nuevamente.');
    }
  }, 2000);
}

function calculateResults() {
  console.log('Calculating results...');
  const questions = PRISMA_DATA.questions[currentTest];
  
  // Inicializar contadores
  const scores = {
    vak: { visual: 0, auditivo: 0, kinestésico: 0 },
    kolb: { asimilador: 0, acomodador: 0, convergente: 0, divergente: 0 },
    gardner: { 
      lingüística: 0, lógico: 0, musical: 0, espacial: 0, 
      corporal: 0, interpersonal: 0, intrapersonal: 0, naturalista: 0 
    },
    honey: { activo: 0, reflexivo: 0, teórico: 0, pragmático: 0 }
  };
  
  // Calcular puntuaciones
  questions.forEach(question => {
    const answer = answers[question.id];
    if (answer) {
      scores.vak[question.vak] += answer;
      scores.kolb[question.kolb] += answer;
      scores.gardner[question.gardner] += answer;
      scores.honey[question.honey] += answer;
    }
  });
  
  // Normalizar a porcentajes
  const normalizedScores = {};
  Object.keys(scores).forEach(model => {
    const total = Object.values(scores[model]).reduce((a, b) => a + b, 0);
    normalizedScores[model] = {};
    Object.keys(scores[model]).forEach(style => {
      normalizedScores[model][style] = total > 0 ? (scores[model][style] / total) * 100 : 0;
    });
  });
  
  // Calcular consistencia
  const consistency = calculateConsistency(normalizedScores);
  
  // Determinar perfil dominante
  const profile = determineProfile(normalizedScores.vak);
  
  testResults = {
    scores: normalizedScores,
    consistency: consistency,
    profile: profile,
    name: studentName
  };
  
  console.log('Results calculated:', testResults);
}

function calculateConsistency(scores) {
  // Calcular desviación estándar como medida de consistencia
  const vakValues = Object.values(scores.vak);
  const mean = vakValues.reduce((a, b) => a + b) / vakValues.length;
  const variance = vakValues.reduce((sum, value) => sum + Math.pow(value - mean, 2), 0) / vakValues.length;
  const stdDev = Math.sqrt(variance);
  
  // Convertir a porcentaje de consistencia (invertido)
  return Math.max(0, 100 - (stdDev * 2));
}

function determineProfile(vakScores) {
  const threshold = 25; // Umbral para considerar un estilo como dominante
  const dominantStyles = Object.entries(vakScores)
    .filter(([style, score]) => score > threshold)
    .map(([style, score]) => style);
  
  if (dominantStyles.length === 1) return 'unimodal';
  if (dominantStyles.length === 2) return 'bimodal';
  if (dominantStyles.length === 3) return 'trimodal';
  return 'multimodal';
}

function displayResults() {
  console.log('Displaying results...');
  const resultsNameEl = document.getElementById('results-name');
  if (resultsNameEl) {
    resultsNameEl.textContent = studentName;
  }
  
  createCharts();
  displayInterpretation();
  displayRecommendations();
}

function createCharts() {
  console.log('Creating charts...');
  // Colores para los gráficos
  const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325'];
  
  try {
    // Gráfico VAK
    const vakCtx = document.getElementById('vak-chart');
    if (vakCtx) {
      charts.vak = new Chart(vakCtx.getContext('2d'), {
        type: 'radar',
        data: {
          labels: ['Visual', 'Auditivo', 'Kinestésico'],
          datasets: [{
            label: 'Tu perfil VAK',
            data: [
              testResults.scores.vak.visual,
              testResults.scores.vak.auditivo,
              testResults.scores.vak.kinestésico
            ],
            backgroundColor: 'rgba(31, 184, 205, 0.2)',
            borderColor: colors[0],
            borderWidth: 2,
            pointBackgroundColor: colors[0]
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            r: {
              beginAtZero: true,
              max: 100,
              ticks: { display: false }
            }
          },
          plugins: {
            legend: { display: false }
          }
        }
      });
    }

    // Gráfico Kolb
    const kolbCtx = document.getElementById('kolb-chart');
    if (kolbCtx) {
      charts.kolb = new Chart(kolbCtx.getContext('2d'), {
        type: 'doughnut',
        data: {
          labels: ['Asimilador', 'Acomodador', 'Convergente', 'Divergente'],
          datasets: [{
            data: [
              testResults.scores.kolb.asimilador,
              testResults.scores.kolb.acomodador,
              testResults.scores.kolb.convergente,
              testResults.scores.kolb.divergente
            ],
            backgroundColor: colors.slice(0, 4),
            borderWidth: 2,
            borderColor: '#fff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: { usePointStyle: true }
            }
          }
        }
      });
    }

    // Gráfico Gardner
    const gardnerCtx = document.getElementById('gardner-chart');
    if (gardnerCtx) {
      charts.gardner = new Chart(gardnerCtx.getContext('2d'), {
        type: 'radar',
        data: {
          labels: ['Lingüística', 'Lógico-matemática', 'Musical', 'Espacial', 'Corporal', 'Interpersonal', 'Intrapersonal', 'Naturalista'],
          datasets: [{
            label: 'Inteligencias Múltiples',
            data: [
              testResults.scores.gardner.lingüística,
              testResults.scores.gardner.lógico,
              testResults.scores.gardner.musical,
              testResults.scores.gardner.espacial,
              testResults.scores.gardner.corporal,
              testResults.scores.gardner.interpersonal,
              testResults.scores.gardner.intrapersonal,
              testResults.scores.gardner.naturalista
            ],
            backgroundColor: 'rgba(255, 193, 133, 0.2)',
            borderColor: colors[1],
            borderWidth: 2,
            pointBackgroundColor: colors[1]
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            r: {
              beginAtZero: true,
              max: 100,
              ticks: { display: false }
            }
          },
          plugins: {
            legend: { display: false }
          }
        }
      });
    }

    // Gráfico de Consistencia (tipo velocímetro)
    const consistencyCtx = document.getElementById('consistency-chart');
    if (consistencyCtx) {
      charts.consistency = new Chart(consistencyCtx.getContext('2d'), {
        type: 'doughnut',
        data: {
          labels: ['Consistencia', 'Variabilidad'],
          datasets: [{
            data: [testResults.consistency, 100 - testResults.consistency],
            backgroundColor: [colors[2], '#e0e0e0'],
            borderWidth: 0,
            circumference: 180,
            rotation: 270
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: function(context) {
                  return context.label + ': ' + Math.round(context.raw) + '%';
                }
              }
            }
          }
        }
      });
    }

    // Gráfico de Resumen
    const summaryCtx = document.getElementById('summary-chart');
    if (summaryCtx) {
      charts.summary = new Chart(summaryCtx.getContext('2d'), {
        type: 'bar',
        data: {
          labels: ['Visual', 'Auditivo', 'Kinestésico'],
          datasets: [{
            label: 'Tu perfil de aprendizaje',
            data: [
              testResults.scores.vak.visual,
              testResults.scores.vak.auditivo,
              testResults.scores.vak.kinestésico
            ],
            backgroundColor: colors.slice(0, 3),
            borderRadius: 8,
            borderSkipped: false,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 100,
              ticks: {
                callback: function(value) {
                  return value + '%';
                }
              }
            }
          }
        }
      });
    }
    
    console.log('Charts created successfully');
  } catch (error) {
    console.error('Error creating charts:', error);
  }
}

function displayInterpretation() {
  const profile = testResults.profile;
  const vakScores = testResults.scores.vak;
  
  // Encontrar el estilo dominante
  const dominantStyle = Object.entries(vakScores)
    .sort(([,a], [,b]) => b - a)[0][0];
  
  let interpretation = `
    <div class="profile-summary">
      <h4>¡Hola ${studentName}!</h4>
      <p>Tu perfil de aprendizaje es <strong>${profile}</strong>.</p>
      <p>${PRISMA_DATA.profileTypes[profile]}</p>
    </div>
    
    <div class="dominant-style">
      <h4>Tu estilo más desarrollado: ${dominantStyle.charAt(0).toUpperCase() + dominantStyle.slice(1)}</h4>
      <p>Con un ${Math.round(vakScores[dominantStyle])}% de preferencia hacia este estilo.</p>
    </div>
    
    <div class="consistency-info">
      <h4>Consistencia: ${Math.round(testResults.consistency)}%</h4>
      <p>${testResults.consistency > 70 ? 
          'Tienes respuestas muy consistentes, lo que indica claridad en tus preferencias.' : 
          'Tu perfil muestra variabilidad, lo que puede indicar flexibilidad en tus estrategias.'}</p>
    </div>
  `;
  
  const interpretationEl = document.getElementById('profile-interpretation');
  if (interpretationEl) {
    interpretationEl.innerHTML = interpretation;
  }
}

function displayRecommendations() {
  const vakScores = testResults.scores.vak;
  const dominantStyle = Object.entries(vakScores)
    .sort(([,a], [,b]) => b - a)[0][0];
  
  const recommendations = PRISMA_DATA.recommendations[dominantStyle];
  
  let html = `
    <div class="recommendation-category">
      <h4>📱 Apps Recomendadas</h4>
      <div class="app-list">
        ${recommendations.apps.map(app => `
          <a href="${app.url}" target="_blank" class="app-item">
            <div class="app-name">${app.name}</div>
            <div class="app-description">${app.description}</div>
          </a>
        `).join('')}
      </div>
    </div>
    
    <div class="recommendation-category">
      <h4>🎯 Técnicas de Estudio</h4>
      <div class="technique-list">
        ${recommendations.techniques.map(technique => `
          <span class="technique-item">${technique}</span>
        `).join('')}
      </div>
    </div>
    
    <div class="recommendation-category">
      <h4>🏠 Ambiente Óptimo</h4>
      <p>${recommendations.environment}</p>
    </div>
  `;
  
  const recommendationsEl = document.getElementById('recommendations-content');
  if (recommendationsEl) {
    recommendationsEl.innerHTML = html;
  }
}

async function generatePDF() {
  showLoadingOverlay();
  
  try {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    // Configurar fuente
    pdf.setFont('helvetica');
    
    // Título
    pdf.setFontSize(24);
    pdf.setTextColor(135, 206, 235);
    pdf.text('PRISMA - Resultados', 20, 30);
    
    // Subtítulo
    pdf.setFontSize(16);
    pdf.setTextColor(0, 0, 0);
    pdf.text(`Perfil de aprendizaje de ${studentName}`, 20, 45);
    
    // Capturar dashboard
    const dashboard = document.getElementById('dashboard');
    if (dashboard) {
      const canvas = await html2canvas(dashboard, {
        scale: 1,
        useCORS: true,
        allowTaint: true
      });
      
      const imgData = canvas.toDataURL('image/png');
      const imgWidth = 170;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 20, 60, imgWidth, imgHeight);
    }
    
    // Footer
    const pageHeight = pdf.internal.pageSize.height;
    pdf.setFontSize(10);
    pdf.setTextColor(100, 100, 100);
    pdf.text('"Para ver claro, basta con cambiar la dirección de la mirada" - El Principito', 20, pageHeight - 30);
    pdf.text('Desarrollador: François Tromp | PRISMA (EDUMURAL – TEST)', 20, pageHeight - 20);
    
    pdf.save(`PRISMA-Resultados-${studentName}.pdf`);
  } catch (error) {
    console.error('Error generando PDF:', error);
    alert('Hubo un error al generar el PDF. Por favor, intenta nuevamente.');
  } finally {
    hideLoadingOverlay();
  }
}

function restartTest() {
  if (confirm('¿Estás seguro de que quieres iniciar un nuevo test? Se perderán los resultados actuales.')) {
    clearProgress();
    
    // Limpiar variables
    currentTest = null;
    currentQuestionIndex = 0;
    answers = {};
    studentName = '';
    testResults = {};
    
    // Limpiar formulario
    const nameInput = document.getElementById('student-name');
    if (nameInput) nameInput.value = '';
    
    // Destruir gráficos existentes
    Object.values(charts).forEach(chart => {
      if (chart && typeof chart.destroy === 'function') {
        chart.destroy();
      }
    });
    charts = {};
    
    showScreen('welcome');
  }
}

function saveProgress() {
  try {
    const progress = {
      currentTest,
      currentQuestionIndex,
      answers,
      studentName
    };
    sessionStorage.setItem('prisma-progress', JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving progress:', error);
  }
}

function loadSavedProgress() {
  try {
    const saved = sessionStorage.getItem('prisma-progress');
    if (saved) {
      const progress = JSON.parse(saved);
      if (progress.currentTest && confirm('¿Quieres continuar con tu test anterior?')) {
        currentTest = progress.currentTest;
        currentQuestionIndex = progress.currentQuestionIndex;
        answers = progress.answers;
        studentName = progress.studentName;
        
        const nameInput = document.getElementById('student-name');
        if (nameInput) nameInput.value = studentName;
        
        setupTest();
        showScreen('test');
        return;
      }
    }
  } catch (error) {
    console.error('Error loading progress:', error);
  }
  // Si no hay progreso guardado, asegurar que se muestre welcome
  showScreen('welcome');
}

function clearProgress() {
  try {
    sessionStorage.removeItem('prisma-progress');
  } catch (error) {
    console.error('Error clearing progress:', error);
  }
}

function showLoadingOverlay() {
  const overlay = document.getElementById('loading-overlay');
  if (overlay) {
    overlay.classList.remove('hidden');
  }
}

function hideLoadingOverlay() {
  const overlay = document.getElementById('loading-overlay');
  if (overlay) {
    overlay.classList.add('hidden');
  }
}