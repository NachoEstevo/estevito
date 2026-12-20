// Small, independent project reader. The HTML links remain useful without JavaScript.
// Content is based on src/data/projects.js and the portfolio's project case studies.
(() => {
  const projects = {
    clearline: {
      title: 'Clearline',
      url: 'https://github.com/NachoEstevo/clearline',
      es: {
        role: 'Infraestructura fintech · Prototipo',
        summary: 'Dos tarjetas intentan gastar el mismo saldo al mismo tiempo.',
        paragraphs: [
          'Clearline simula la emisión de tarjetas corporativas multidivisa. La autorización en tiempo real decide si hay saldo disponible y registra la reserva en un ledger de doble partida.',
          'La consola permite probar pagos y revisar cómo se concilian las autorizaciones, los movimientos del ledger y los archivos de compensación.',
        ],
        focus: 'Autorización de tarjetas · Ledger de doble partida · Conciliación',
        action: 'Ver el código en GitHub',
      },
      en: {
        role: 'Fintech infrastructure · Prototype',
        summary: 'Two cards try to spend the same balance at the same time.',
        paragraphs: [
          'Clearline simulates multi-currency corporate card issuing. Real-time authorization checks the available balance and records the hold in a double-entry ledger.',
          'The operator console lets you try payments and inspect how authorizations, ledger entries, and clearing files reconcile.',
        ],
        focus: 'Card authorization · Double-entry ledger · Reconciliation',
        action: 'View code on GitHub',
      },
    },
    'settlement-lab': {
      title: 'Settlement Lab',
      url: 'https://github.com/NachoEstevo/settlement-lab',
      es: {
        role: 'Fintech · Laboratorio reproducible',
        summary: 'Tres bancos, tres pagos y un solo lote.',
        paragraphs: [
          'Tres bancos tienen 20 de saldo y cada uno debe pagar 100 al siguiente. Una liquidación conjunta permite completar los tres pagos y dejar a cada banco con sus 20.',
          'El laboratorio deja ejecutar ese caso y observar qué pasa si un pago se cancela al confirmar el lote o si la base pierde su nodo primario. Un verificador puede reproducir el historial resultante.',
        ],
        focus: 'Liquidez · Liquidación por lotes · Consistencia transaccional',
        action: 'Ver el código en GitHub',
      },
      en: {
        role: 'Fintech · Reproducible lab',
        summary: 'Three banks, three payments, one batch.',
        paragraphs: [
          'Three banks have 20 units of cash, and each owes 100 to the next. Settling them together clears all three payments and leaves each bank with its original 20.',
          'The lab runs that scenario and lets you observe what happens if a payment is canceled as the batch commits or if the database loses its primary. A verifier can replay the resulting history.',
        ],
        focus: 'Liquidity · Batch settlement · Transactional consistency',
        action: 'View code on GitHub',
      },
    },
    turntrace: {
      title: 'Turntrace',
      url: 'https://github.com/NachoEstevo/turntrace',
      es: {
        role: 'Herramientas para agentes de voz · CLI',
        summary: 'El agente confirma el jueves. El proveedor reservó el martes.',
        paragraphs: [
          'Turntrace reproduce ese error con un reloj virtual y eventos de una llamada, el agente, el proveedor y el reproductor de audio.',
          'La herramienta explora distintos órdenes de entrega, encuentra qué par de eventos cambia el resultado y guarda ambos recorridos como JSON reproducible.',
        ],
        focus: 'Depuración determinista · Agentes de voz · Reproducción de eventos',
        action: 'Ver el código en GitHub',
      },
      en: {
        role: 'Voice agent tooling · CLI',
        summary: 'The agent confirms Thursday. The provider booked Tuesday.',
        paragraphs: [
          'Turntrace reproduces the failure on a virtual clock with events from a caller, an agent, a booking provider, and an audio player.',
          'It explores delivery orders, isolates the pair of events that changes the outcome, and saves both runs as replayable JSON.',
        ],
        focus: 'Deterministic debugging · Voice agents · Event replay',
        action: 'View code on GitHub',
      },
    },
    audiofx: {
      title: 'AudioFX',
      url: 'https://github.com/NachoEstevo/audiofx',
      es: {
        role: 'Herramientas de producción · Audio',
        summary: 'Del estudio de sonido a FFmpeg.',
        paragraphs: [
          'AudioFX reúne un estudio web y una CLI para probar y encadenar efectos de sonido para video. Podés ajustar un efecto, escucharlo y exportar la misma cadena de filtros que usa la vista previa.',
          'Las cadenas se pueden usar desde FFmpeg, Remotion o un script de render. El repositorio incluye herramientas para que agentes de código elijan y apliquen efectos.',
        ],
        focus: 'Diseño sonoro · Filtros de FFmpeg · Automatización de video',
        action: 'Ver el código en GitHub',
      },
      en: {
        role: 'Production tools · Audio',
        summary: 'From sound design studio to FFmpeg.',
        paragraphs: [
          'AudioFX provides a web studio and a CLI for previewing and chaining sound effects for video. You can adjust an effect, listen to it, and export the same filter chain used in the preview.',
          'The chains work with FFmpeg, Remotion, or a render script. The repository includes tools that help coding agents choose and apply effects.',
        ],
        focus: 'Sound design · FFmpeg filters · Video automation',
        action: 'View code on GitHub',
      },
    },
    vocero: {
      title: 'Vocero',
      url: 'mailto:igestevo@gmail.com',
      es: {
        role: 'Voice Agents',
        summary: 'Flujos de voz para operaciones reales.',
        paragraphs: [
          'Una plataforma privada para explorar agentes de voz, transferencias a personas, integraciones y control operativo.',
          'El trabajo reúne flujos de llamadas, salud de integraciones y herramientas para revisar qué necesita un equipo antes de poner una automatización en uso.',
        ],
        focus: 'Agentes de voz · Integraciones · Operaciones',
        action: 'Conversar sobre Vocero',
      },
      en: {
        role: 'Voice Agents',
        summary: 'Voice workflows for real operations.',
        paragraphs: [
          'A private platform exploring voice agents, human handoff, integrations, and operational control.',
          'The work brings together call flows, integration health, and tools for reviewing what a team needs before putting automation into use.',
        ],
        focus: 'Voice agents · Integrations · Operations',
        action: 'Ask about Vocero',
      },
    },
    rely: {
      title: 'Rely',
      url: 'https://rely.business',
      es: {
        role: 'Cofundador',
        summary: 'Crear una empresa es el primer paso.',
        paragraphs: [
          'Cofundé Rely para que puedas abrir y manejar una empresa en Estados Unidos desde Latinoamérica. Trabajo tanto en lo que ves en pantalla como en lo que pasa con tus datos y documentos de un trámite al siguiente.',
        ],
        decision: {
          title: 'Qué pasa después de abrir tu empresa',
          story: 'Si Rely terminaba el día que te entregábamos los papeles de tu empresa, al día siguiente te tocaba empezar de cero con el banco. Y buena parte de lo que te iba a pedir ya nos lo habías contado.',
          choice: 'Por eso organizamos Rely alrededor de cada empresa. Los datos de los socios, la actividad y los documentos quedan juntos y se pueden volver a usar. Así, cuando querés abrir una cuenta, parte de la solicitud ya está lista para que la revises.',
        },
        focus: 'Apertura de empresas · Documentos · Integraciones bancarias',
        action: 'Visitar Rely',
      },
      en: {
        role: 'Co-founder',
        summary: 'Starting a company is the first step.',
        paragraphs: [
          'I co-founded Rely to help people in Latin America start and run a US company. I work on the screens founders use and on how their information and documents carry over from one application to the next.',
        ],
        decision: {
          title: 'What happens after you start your company?',
          story: 'If Rely ended the day we handed over your company documents, you’d be starting from scratch with the bank the next morning. And you’d already given us many of the answers.',
          choice: 'We built a single profile for each company and reuse it across applications. That lets us fill in part of the bank application up front. You review what we filled in and add what’s missing.',
        },
        focus: 'Company formation · Documents · Banking integrations',
        action: 'Visit Rely',
      },
    },
    atrae: {
      title: 'Atrae',
      url: 'https://atrae.app',
      es: {
        role: 'Acelera · Producto, diseño e ingeniería',
        summary: 'Encontrar a quién venderle empieza con una charla.',
        paragraphs: [
          'En Atrae estamos construyendo un asistente para equipos comerciales. Le contás qué vendés y a quién, y te ayuda a encontrar empresas que podrían ser tus clientes y a decidir con quién hablar en cada una.',
        ],
        decision: {
          title: '¿Hasta dónde dejamos que decida la IA?',
          story: 'En una de las primeras versiones, Atrae podía comprar datos de hasta 20 personas mientras vos todavía estabas pensando a qué empresas querías venderles.',
          choice: 'Separamos la búsqueda de la compra. Podés cambiar de idea todas las veces que quieras. Recién cuando confirmás el pedido reservamos tus créditos. Si pedís diez contactos y conseguimos siete, te cobramos siete.',
        },
        focus: 'IA conversacional · Búsqueda de empresas · Créditos',
        action: 'Visitar Atrae',
      },
      en: {
        role: 'Acelera · Product, design & engineering',
        summary: 'Finding your next customer starts with a conversation.',
        paragraphs: [
          'At Atrae we’re building an assistant for sales teams. Tell it what you sell and who you sell to. It helps you find companies that might need your product and figure out who to talk to at each one.',
        ],
        decision: {
          title: 'How much should the AI decide for you?',
          story: 'In an early version, a search could have us buy contact details for up to 20 people before you’d picked a single company. You might still be figuring out which market to go after.',
          choice: 'We separated research from buying contacts. You can change your mind as often as you like. We reserve credits only when you confirm an order. If you ask for ten contacts and we find seven, you pay for seven.',
        },
        focus: 'Conversational AI · Company search · Credits',
        action: 'Visit Atrae',
      },
    },
    'design-vault': {
      title: 'Design Vault',
      url: 'https://design.nachoestevo.com',
      es: {
        role: 'Diseño · Herramientas para agentes',
        summary: 'Que tus referencias no se queden guardadas.',
        paragraphs: [
          'Design Vault conecta una biblioteca de inspiración con el trabajo de diseño de un agente. Design Shelf permite guardar imágenes de X con notas y etiquetas para recuperar después lo que sirve para cada proyecto.',
          'La skill trabaja con originales de tu biblioteca o con descripciones visuales compartidas. Las imágenes originales se mantienen privadas.',
        ],
        focus: 'Referencias visuales · Extensión de navegador · Skills',
        action: 'Explorar Design Vault',
      },
      en: {
        role: 'Design · Agent tools',
        summary: 'Put your saved references to work.',
        paragraphs: [
          'Design Vault connects an inspiration library to an agent’s design work. Design Shelf saves images from X with notes and tags so useful references can be retrieved for each project.',
          'The skill works with originals from your library or shared visual descriptions. Original images stay private.',
        ],
        focus: 'Visual references · Browser extension · Skills',
        action: 'Explore Design Vault',
      },
    },
    acelera: {
      title: 'Acelera',
      url: 'https://acelera.agency',
      es: {
        role: 'CoFounder',
        summary: 'De una idea a un producto en uso.',
        paragraphs: [
          'En Acelera construimos software a medida y herramientas con inteligencia artificial. De la primera conversación al diseño y desarrollo del producto.',
          'Como cofundador, trabajo en producto, diseño e ingeniería. También construimos productos propios, como Atrae.',
        ],
        focus: 'Producto · Software a medida · Inteligencia artificial',
        action: 'Visitar Acelera',
      },
      en: {
        role: 'CoFounder',
        summary: 'From an idea to a product in use.',
        paragraphs: [
          'At Acelera we build custom software and AI tools. From the first conversation to product design and development.',
          'As co-founder, I work across product, design and engineering. We also build our own products, including Atrae.',
        ],
        focus: 'Product · Custom software · Artificial intelligence',
        action: 'Visit Acelera',
      },
    },
    mira: {
      title: 'Mira',
      es: {
        role: 'Producto e ingeniería',
        summary: '¿Qué cambió en los anuncios de una marca desde la última vez que miraste?',
        paragraphs: [
          'Con Mira podés seguir marcas en Facebook e Instagram, comparar cómo presentan una misma oferta y guardar los anuncios que te sirven en un tablero para tu equipo.',
        ],
        decision: {
          title: 'Cómo pasamos de buscar anuncios a seguir campañas',
          story: 'Si hoy ves diez anuncios de una marca y mañana ves tres, ¿la marca frenó siete o nos llegó la lista incompleta?',
          choice: 'Para poder responder eso, armamos un catálogo propio y guardamos cómo cambia cada marca semana a semana. Si un anuncio desaparece, esperamos a que falte en dos revisiones completas seguidas antes de avisarte. Eso lleva más tiempo, pero evita que confundas un error nuestro con una decisión de la marca.',
        },
        focus: 'Búsqueda de anuncios · Seguimiento de marcas · Tableros compartidos',
      },
      en: {
        role: 'Product and engineering',
        summary: 'What changed in a brand’s ads since you last checked?',
        paragraphs: [
          'With Mira you can follow brands on Facebook and Instagram, compare how they pitch the same offer and save useful ads to a board for your team.',
        ],
        decision: {
          title: 'How we went from finding ads to tracking campaigns',
          story: 'If a brand has ten ads today and we see three tomorrow, did it stop running seven or did we get an incomplete list?',
          choice: 'We built a catalog that keeps a history for each brand. Before we flag an ad as missing, it has to be absent from two complete checks in a row. We’d rather tell you a little later than have you mistake a gap in our data for a change in strategy.',
        },
        focus: 'Ad search · Brand tracking · Shared boards',
      },
    },
    kyoto: {
      title: 'Kyoto',
      url: 'https://kyoto.nachoestevo.com',
      es: {
        role: 'Experimento personal',
        summary: 'Una pausa entre puertas torii.',
        paragraphs: [
          'Una exploración interactiva en 3D inspirada en Fushimi Inari. Una escena para recorrer entre árboles y puertas torii, con tiempo para mirar sus detalles.',
          'Es un espacio personal para experimentar con escenas 3D y la sensación de recorrer un lugar desde el navegador.',
        ],
        focus: '3D interactivo · Experiencia en el navegador',
        caption: 'Una vista de la escena de Fushimi Inari.',
        action: 'Explorar Kyoto',
      },
      en: {
        role: 'Personal experiment',
        summary: 'A quiet moment among the torii.',
        paragraphs: [
          'An interactive 3D exploration inspired by Fushimi Inari. A scene to walk through trees and torii gates, with time to notice the details.',
          'A personal space to experiment with 3D scenes and the feeling of exploring a place in the browser.',
        ],
        focus: 'Interactive 3D · Browser experience',
        caption: 'A view of the Fushimi Inari scene.',
        action: 'Explore Kyoto',
      },
    },
    faro: {
      title: 'Faro',
      url: 'https://faro-argentina.vercel.app/',
      es: {
        role: 'Producto, sistemas de datos e investigación',
        summary: 'Hacer legible la evidencia pública.',
        paragraphs: [
          'Faro organiza registros oficiales de obras y gasto público en mapas y fichas que se pueden investigar. Cada caso reúne fuentes, datos y límites de verificación para que una persona pueda seguir el rastro.',
          'Trabajé en la estructura de datos, los flujos de búsqueda y filtros, la interacción con el mapa y el lenguaje del producto. La interfaz ayuda a revisar la evidencia y a entender qué necesita una comprobación adicional.',
        ],
        focus: 'Datos públicos · Mapas · Trazabilidad de fuentes',
        caption: 'El mapa y explorador de obras públicas de Faro.',
        action: 'Explorar Faro',
      },
      en: {
        role: 'Product, data systems & investigation',
        summary: 'Making public evidence legible.',
        paragraphs: [
          'Faro organizes official public-works and spending records into maps and searchable case files. Each case brings together sources, data and verification limits so a person can follow the evidence.',
          'I worked on data structure, search and filtering flows, map interaction and product language. The interface helps people inspect the evidence and understand what still needs an additional check.',
        ],
        focus: 'Public data · Maps · Source traceability',
        caption: 'Faro’s public-works map and explorer.',
        action: 'Explore Faro',
      },
    },
    vueltito: {
      title: 'Vueltito',
      url: 'https://vueltito.vercel.app/',
      es: {
        role: 'Ingeniería de producto · Experiencia de pagos',
        summary: 'Pequeñas contribuciones, visibles desde el checkout.',
        paragraphs: [
          'Vueltito propone sumar una microdonación al momento de comprar. La contribución se muestra antes del pago, con el consentimiento del comprador y una ONG verificada como destino.',
          'Mi trabajo combina ingeniería de producto y experiencia de pagos. El proyecto conecta el checkout con un registro auditable de las contribuciones, pensado para acompañar su posterior conciliación.',
        ],
        focus: 'Integración con comercios · Consentimiento · Registro de aportes',
        caption: 'La propuesta de microdonaciones de Vueltito.',
        action: 'Conocer Vueltito',
      },
      en: {
        role: 'Product engineering · Payments experience',
        summary: 'Small contributions, visible at checkout.',
        paragraphs: [
          'Vueltito brings a microdonation into the purchase flow. The contribution is shown before payment, with the buyer’s consent and a verified NGO as its destination.',
          'My work combines product engineering and payments experience. The project connects checkout with an auditable contribution ledger, designed to support later reconciliation.',
        ],
        focus: 'Commerce integration · Consent · Contribution ledger',
        caption: 'Vueltito’s microdonation experience.',
        action: 'Discover Vueltito',
      },
    },
    musa: {
      title: 'MUSA',
      url: 'https://musa-landing-vercel.vercel.app',
      es: {
        role: 'Proyecto en equipo · Musicathon 2026',
        summary: 'Música que también se puede leer y sentir.',
        paragraphs: [
          'MUSA es un prototipo de accesibilidad musical. Explora cómo transformar letras sincronizadas y la estructura de una canción en una experiencia visual, legible y táctil.',
          'Lo construimos en equipo con Mauro Proto usando React Native y Expo. El proyecto combina letras de Musixmatch, análisis de pistas con LALAL.AI y respuesta háptica. Recibió el Premio Especial LALAL.AI en Musicathon 2026.',
        ],
        focus: 'React Native · Expo · Accesibilidad · Respuesta háptica',
        caption: 'MUSA, un experimento de accesibilidad musical.',
        action: 'Ver el proyecto',
      },
      en: {
        role: 'Team project · Musicathon 2026',
        summary: 'Music you can also read and feel.',
        paragraphs: [
          'MUSA is a music-accessibility prototype. It explores how synchronized lyrics and song structure can become a visual, readable and tactile experience.',
          'Built together with Mauro Proto using React Native and Expo, the project combines Musixmatch lyrics, LALAL.AI track analysis and haptic feedback. It received the LALAL.AI Special Prize at Musicathon 2026.',
        ],
        focus: 'React Native · Expo · Accessibility · Haptic feedback',
        caption: 'MUSA, an experiment in music accessibility.',
        action: 'View the project',
      },
    },
    cardo: {
      title: 'Cardo',
      url: 'https://cardo.cash/',
      es: {
        role: 'Hackathon de Cardano',
        summary: 'En dos días armamos una fintech.',
        paragraphs: [
          'Queríamos que pudieras pagar un café con ADA aunque en el bar nadie supiera qué era Cardano.',
          'Para cuando terminó el hackathon, ya podías cargar ADA en tu cuenta de Cardo sin presentar documentos y comprar una tarjeta virtual en dólares. La agregabas a Google Wallet o Apple Pay y pagabas con el celular como con cualquier otra tarjeta.',
        ],
        focus: 'Cardano · Pagos · Emisión de tarjetas virtuales',
        action: 'Visitar Cardo',
      },
      en: {
        role: 'Cardano Hackathon',
        summary: 'We built a fintech in two days.',
        paragraphs: [
          'We wanted you to be able to buy a coffee with ADA even if nobody at the café had ever heard of Cardano.',
          'By the end of the hackathon, you could fund your Cardo account with ADA without uploading ID and buy a virtual card in US dollars. You could add it to Google Wallet or Apple Pay and tap your phone to pay just like you would with any other card.',
        ],
        focus: 'Cardano · Payments · Virtual card issuance',
        action: 'Visit Cardo',
      },
    },
    yieldos: {
      title: 'YieldOS',
      url: 'https://github.com/platanus-hack/platanus-hack-26-ar-team-10',
      es: {
        role: 'Platanus Hack 26 · Herramientas para agentes',
        summary: 'Un contrato antes de una acción riesgosa.',
        paragraphs: [
          'YieldOS explora una capa de seguridad entre los agentes de código y el proyecto. Políticas ejecutables y contratos de validación controlan acciones como instalar dependencias, leer credenciales o crear commits.',
          'Durante Platanus Hack 26 trabajé en la arquitectura de producto y en cómo explicar sus límites de seguridad. La propuesta reúne eventos auditables y evidencia de corrección para entender por qué una acción está bloqueada.',
        ],
        focus: 'Seguridad de agentes · Políticas ejecutables · Auditoría',
        caption: 'YieldOS, construido durante Platanus Hack 26.',
        action: 'Ver el repositorio',
      },
      en: {
        role: 'Platanus Hack 26 · Agent tooling',
        summary: 'A contract before a risky action.',
        paragraphs: [
          'YieldOS explores a security layer between coding agents and project work. Executable policies and validation contracts gate actions such as installing dependencies, reading credentials or creating commits.',
          'During Platanus Hack 26, I worked on product architecture and how to explain its safety boundaries. The proposal brings together auditable events and proof-of-fix evidence to explain why an action is blocked.',
        ],
        focus: 'Agent safety · Executable policies · Auditing',
        caption: 'YieldOS, built during Platanus Hack 26.',
        action: 'View the repository',
      },
    },
  };
  const links = [...document.querySelectorAll('.project-link[data-project]')].filter(
    link => projects[link.dataset.project]
  );
  if (!links.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const panel = document.createElement('section');
  panel.id = 'project-details';
  panel.className = 'project-detail';
  panel.setAttribute('aria-labelledby', 'project-detail-title');
  panel.hidden = true;
  links[0].closest('.project-grid').after(panel);
  let activeId = null;
  let sourceLink = null;
  let cardTop = 24;
  let revision = 0;
  let animations = [];
  let focusAfterHistory = false;

  const language = () => (document.documentElement.lang === 'en' ? 'en' : 'es');
  const makeElement = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  };
  const stopAnimations = () => {
    animations.forEach(animation => animation.cancel());
    animations = [];
  };
  function animate(element, frames, duration) {
    if (reducedMotion.matches || typeof element.animate !== 'function') {
      return Promise.resolve();
    }
    const animation = element.animate(frames, {
      duration,
      easing: 'cubic-bezier(.22, 1, .36, 1)',
    });
    animations.push(animation);
    return animation.finished.catch(() => {});
  }
  function renderContent(id, decisionOpen = false) {
    const project = projects[id];
    const copy = project[language()];
    const content = makeElement('div', 'project-detail-content');
    const header = makeElement('div', 'project-detail-header');
    const heading = makeElement('h3', null, project.title);
    heading.id = 'project-detail-title';
    heading.tabIndex = -1;
    const close = makeElement('button', 'project-detail-close');
    close.type = 'button';
    close.setAttribute(
      'aria-label',
      language() === 'en'
        ? `Close ${project.title} details`
        : `Cerrar detalle de ${project.title}`
    );
    const closeMark = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    closeMark.setAttribute('viewBox', '0 0 24 24');
    closeMark.setAttribute('aria-hidden', 'true');
    closeMark.setAttribute('focusable', 'false');
    const closeLines = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    closeLines.setAttribute('d', 'M6 6L18 18M18 6L6 18');
    closeMark.append(closeLines);
    close.append(closeMark);
    close.addEventListener('click', requestClose);
    header.append(heading, close);

    const body = makeElement('div', 'project-detail-body');
    body.append(makeElement('p', 'project-detail-summary', copy.summary));
    copy.paragraphs.forEach(paragraph => body.append(makeElement('p', null, paragraph)));
    content.append(
      header,
      makeElement('p', 'project-detail-role', copy.role),
      body,
      makeElement('p', 'project-detail-focus', copy.focus)
    );
    if (copy.decision) {
      const { title, story, choice } = copy.decision;
      const details = makeElement('details', 'project-decision');
      details.open = decisionOpen;
      details.append(
        makeElement('summary', null, language() === 'en' ? 'Behind the product' : 'Detrás del producto'),
        makeElement('h4', null, title),
        makeElement('p', null, story),
        makeElement('p', null, choice)
      );
      content.append(details);
    }
    if (project.url && copy.action) {
      const external = makeElement('a', 'project-detail-external', copy.action);
      external.href = project.url;
      const actions = makeElement('div', 'project-detail-actions');
      actions.append(external);
      if (copy.status)
        actions.append(makeElement('span', 'project-detail-status', copy.status));
      content.append(actions);
    }
    panel.replaceChildren(content);
    return { content, heading };
  }

  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  // The reader shows the original image. Fetch and decode it on intent (hover, focus,
  // press) so the click itself never waits for the network.
  const originals = new Map();
  function warm(link) {
    const source = link
      .querySelector('.project-image > img')
      ?.srcset?.split(',')
      .pop()
      .trim()
      .split(/\s+/)[0];
    if (!source || originals.has(source)) return;
    const original = new Image();
    original.src = source;
    originals.set(source, original);
    original.decode().catch(() => {});
  }

  let layoutTransition;
  async function morph(change, image, direction) {
    stopAnimations();
    if (layoutTransition) {
      const previous = layoutTransition;
      previous.skipTransition();
      await previous.finished.catch(() => {});
    }
    const before = image?.getBoundingClientRect();
    if (
      document.startViewTransition &&
      !reducedMotion.matches &&
      !document.documentElement.hasAttribute('data-theme-reveal')
    ) {
      document.documentElement.dataset.projectMorph = direction;
      // Everything that reflows around the image glides with it: the other sections and
      // the image's own neighbours inside its section.
      const section = image.closest('.section');
      const siblings = [
        ...document.querySelectorAll('.page > .section, .page > .footer'),
      ].flatMap(block =>
        block === section
          ? [...block.children].filter(child => !child.contains(image))
          : [block]
      );
      siblings.forEach(
        (block, index) => (block.style.viewTransitionName = `project-flow-${index}`)
      );
      image.style.viewTransitionName = 'selected-project';
      // The copy enters and leaves on its own, shorter timing.
      panel.style.viewTransitionName = 'project-detail';
      const transition = document.startViewTransition(change);
      layoutTransition = transition;
      // An interrupted or skipped morph is expected; only `finished` is awaited.
      transition.ready.catch(() => {});
      transition.updateCallbackDone.catch(() => {});
      try {
        await transition.finished;
      } catch {
      } finally {
        image.style.viewTransitionName = '';
        panel.style.viewTransitionName = '';
        siblings.forEach(block => (block.style.viewTransitionName = ''));
        delete document.documentElement.dataset.projectMorph;
        if (layoutTransition === transition) layoutTransition = null;
      }
    } else {
      change();
      const after = image?.getBoundingClientRect();
      if (!panel.hidden)
        animate(
          panel,
          [
            { opacity: 0, transform: 'translateY(12px)' },
            { opacity: 1, transform: 'none' },
          ],
          380
        );
      if (before && after?.width)
        await animate(
          image,
          [
            {
              transformOrigin: 'top left',
              transform: `translate(${before.x - after.x}px, ${
                before.y - after.y
              }px) scale(${before.width / after.width}, ${before.height / after.height})`,
            },
            { transformOrigin: 'top left', transform: 'none' },
          ],
          450
        );
    }
  }
  function resetCard() {
    const thumbnail = sourceLink?.querySelector('.project-image > img');
    if (thumbnail?.dataset.cardSizes) thumbnail.sizes = thumbnail.dataset.cardSizes;
    sourceLink?.closest('.project')?.classList.remove('project--open');
    sourceLink?.closest('.project-grid')?.classList.remove('project-grid--reading');
  }
  async function showProject(id, { focus = false, scroll = false } = {}) {
    if (id === activeId) return;
    const nextLink = links.find(link => link.dataset.project === id);
    if (!nextLink) return;
    if (nextLink.closest('#more-projects[inert]')) {
      nextLink.dispatchEvent(new Event('cv:reveal-project', { bubbles: true }));
    }
    const currentRevision = ++revision;
    const image = nextLink.querySelector('.project-image');
    const thumbnail = image.querySelector('img');
    const origin = image.getBoundingClientRect();
    if (thumbnail?.srcset) {
      // Always request the original in the reader, including on narrow screens.
      // It is normally warm already; on a slow connection the morph starts on time
      // with the thumbnail and the original replaces it when it arrives.
      warm(nextLink);
      thumbnail.sizes = '680px';
      await Promise.race([thumbnail.decode().catch(() => {}), wait(150)]);
      if (currentRevision !== revision) return;
    }
    panel.setAttribute('aria-busy', 'true');
    await morph(() => {
      resetCard();
      activeId = id;
      sourceLink = nextLink;
      // Deep links have no visible starting card. Keep their return target in view.
      cardTop = origin.top >= 0 && origin.bottom <= innerHeight ? origin.top : 24;
      links.forEach(link =>
        link.setAttribute('aria-expanded', String(link === sourceLink))
      );
      const card = sourceLink.closest('.project');
      card.classList.add('project--open');
      card.closest('.project-grid').classList.add('project-grid--reading');
      card.append(panel);
      panel.hidden = false;
      renderContent(id);
      if (scroll) {
        // Include the final scroll position in the new View Transition snapshot.
        // The browser interpolates position and size together in one animation.
        window.scrollTo({
          top: Math.max(0, window.scrollY + image.getBoundingClientRect().top - 24),
          behavior: 'instant',
        });
      }
    }, image, 'open');
    if (currentRevision !== revision) return;
    panel.removeAttribute('aria-busy');
    const heading = panel.querySelector('h3');
    if (focus) heading.focus({ preventScroll: true });
  }
  let closing = false;
  async function closeProject({ focus = false, restore = true } = {}) {
    if (!activeId || closing) return;
    closing = true;
    ++revision;
    const link = sourceLink;
    const image = link.querySelector('.project-image');
    try {
      await morph(() => {
        panel.hidden = true;
        resetCard();
        activeId = null;
        links.forEach(item => item.setAttribute('aria-expanded', 'false'));
        if (restore) {
          const rect = image.getBoundingClientRect();
          const top = Math.min(cardTop, Math.max(24, innerHeight - rect.height - 24));
          window.scrollTo({ top: window.scrollY + rect.top - top, behavior: 'instant' });
        }
      }, image, 'close');
      if (focus) link.focus({ preventScroll: true });
    } finally {
      closing = false;
    }
  }

  window.cvProjects = {
    close: async () => {
      if (!activeId) return;
      history.replaceState(null, '', `${location.pathname}${location.search}`);
      await closeProject({ restore: false });
    },
  };
  function requestClose() {
    // Close in this frame: history.back can restore scroll and dispatch both
    // popstate and hashchange, cancelling the shared-image transition twice.
    const state = { ...history.state };
    delete state.cvProject;
    history.replaceState(state, '', `${location.pathname}${location.search}`);
    closeProject({ focus: true });
  }
  function syncFromHash() {
    const id = location.hash.replace(/^#project-/, '');
    if (projects[id]) showProject(id, { scroll: true, focus: focusAfterHistory });
    else
      closeProject({
        focus: focusAfterHistory || panel.contains(document.activeElement),
      });
    focusAfterHistory = false;
  }
  links.forEach(link => {
    link.setAttribute('href', `#project-${link.dataset.project}`);
    link.setAttribute('aria-controls', panel.id);
    link.setAttribute('aria-expanded', 'false');
    for (const intent of ['pointerenter', 'pointerdown', 'focus'])
      link.addEventListener(intent, () => warm(link), { passive: true });
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      // The second half of a double click must not reverse what the first half started.
      if (event.detail > 1) return;
      const id = link.dataset.project;
      if (activeId === id) return requestClose();
      // Only one history entry per open reader. Back closes it to the previous section.
      const method = activeId && history.state?.cvProject ? 'replaceState' : 'pushState';
      history[method]({ ...history.state, cvProject: true }, '', `#project-${id}`);
      showProject(id, { focus: true, scroll: true });
    });
  });
  // While a morph runs the browser sends every click to the root element. The reader is
  // already laid out underneath, so a click where its close button sits still closes it.
  document.addEventListener('click', event => {
    if (!layoutTransition || !activeId || event.target !== document.documentElement)
      return;
    const bounds = panel.querySelector('.project-detail-close')?.getBoundingClientRect();
    if (
      bounds &&
      event.clientX >= bounds.left &&
      event.clientX <= bounds.right &&
      event.clientY >= bounds.top &&
      event.clientY <= bounds.bottom
    )
      requestClose();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !activeId || document.querySelector('dialog[open]'))
      return;
    event.preventDefault();
    requestClose();
  });
  document.addEventListener('cv:languagechange', () => {
    if (!activeId) return;
    const focusedClass = panel.contains(document.activeElement)
      ? document.activeElement.className
      : null;
    renderContent(activeId, Boolean(panel.querySelector('.project-decision[open]')));
    if (focusedClass === 'project-detail-close')
      panel.querySelector('.project-detail-close').focus({ preventScroll: true });
  });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) stopAnimations();
  });
  window.addEventListener('hashchange', syncFromHash);
  window.addEventListener('popstate', syncFromHash);
  syncFromHash();
})();
