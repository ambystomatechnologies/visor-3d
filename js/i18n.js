/**
 * Sistema Bilingüe (Español por defecto / Inglés) y Modal de Donaciones
 * Visor 3D Anatómico (AnatoCut) · Ambystoma Technologies
 */

const VISOR3D_I18N = {
  es: {
    pageTitle: "Visor 3D Anatómico | Herramienta de Sección y Corte Didáctico",
    logoBadge: "3D Didáctico",
    logoSubtitle: "Visor anatómico con corte transversal",
    btnDonate: "Donar",
    btnTurntable: "Mesa giratoria",
    btnTurntableStop: "Detener Mesa Giratoria",
    btnTurntableTitle: "Rotar la muestra 360° continuamente (haz clic en la pantalla o vuelve a presionar para detener)",
    btnLoadModel: "Cargar Modelo 3D",
    btnLoadModelTitle: "Subir archivo 3D con o sin texturas",
    btnSamples: "Modelos de muestra",
    btnSamplesTitle: "Abrir galería de modelos de muestra anatómicos",
    btnResetViewTitle: "Centrar cámara (Espacio)",
    btnScreenshotTitle: "Capturar imagen en alta resolución",
    btnFullscreenTitle: "Pantalla completa (F)",
    btnHelpTitle: "Instrucciones didácticas",
    panelTitle: "Herramienta de Sección y Corte",
    toggleSlicerTitle: "Activar / Desactivar plano de corte",
    groupSlicerTitle: "Herramientas de Corte",
    lblPlane: "Plano Anatómico",
    planeAxial: "Axial",
    planeAxialTitle: "Corte horizontal (Superior/Inferior)",
    planeSagital: "Sagital",
    planeSagitalTitle: "Corte longitudinal sagital (Izquierda/Derecha)",
    planeCoronal: "Coronal",
    planeCoronalTitle: "Corte longitudinal coronal (Anterior/Posterior)",
    planeCustom: "Libre",
    planeCustomTitle: "Inclinación angular personalizada",
    lblAngleX: "Inclinación X (°)",
    lblAngleZ: "Inclinación Z (°)",
    lblSlicePos: "Posición del Corte",
    tickStart: "Inicio",
    tickMid: "Medio",
    tickEnd: "Fin",
    btnStepPrev: "◀ Anterior",
    btnStepNext: "Siguiente ▶",
    btnInvertSlice: "Invertir Vista",
    lblShowHelper: "Mostrar lámina guía de corte",
    lblHelperOpacity: "Transparencia de la lámina",
    tickCrystal: "0% (Cristal puro)",
    btnPlayScan: "Reproducir Escaneo Continuo",
    btnPauseScan: "Pausar Escaneo",
    groupRotationTitle: "Herramientas de Giro",
    lblModelOrientation: "Orientación del Modelo",
    lblAxisX: "Inclinación Vertical",
    lblAxisZ: "Rotación Frontal (Roll)",
    axisXTag: "Eje X",
    axisZTag: "Eje Z",
    lblVisualMode: "Modo Visual:",
    modeRealistic: "Realista",
    modeClay: "Yeso",
    modeXray: "Rayos X",
    modeWireframe: "Malla",
    lblLight: "Luz:",
    infoModelPrefix: "Modelo:",
    infoPolyPrefix: "Polígonos:",
    infoPolyCalc: "Polígonos: Calculando...",
    btnMobileTools: "Herramientas",
    samplesModalTitle: "Modelos Anatómicos de Muestra",
    samplesModalSub: "Selecciona una pieza ósea para cargarla en el visor 3D didáctico",
    filterAll: "Todos (8)",
    filterBirds: "🦅 Aves (2)",
    filterMammals: "🐺 Mamíferos (4)",
    filterFish: "🐟 Peces (2)",
    samplesFooterHint: "💡 También puedes subir tus propios modelos y texturas con el botón \"Cargar Modelo 3D\"",
    btnClose: "Cerrar",
    btnExamineSample: "Examinar esta muestra",
    helpModalTitle: "Guía para Docentes y Estudiantes",
    companyBadge: "Desarrollo Oficial",
    companyTitle: "Este visor fue desarrollado por Ambystoma Technologies",
    contactEmailLabel: "Email de contacto:",
    btnContactEmail: "Contactar por Email",
    helpSec1Title: "🦴 ¿Cómo cargar tus modelos 3D y texturas?",
    helpSec1Intro: "Puedes arrastrar cualquier archivo directamente a la ventana, o hacer clic en <strong>\"Cargar Modelo 3D\"</strong>:",
    helpSec1Li1: "<strong>Formato GLB / GLTF:</strong> Es el más recomendado. Contiene el hueso y sus texturas empaquetados en un solo archivo.",
    helpSec1Li2: "<strong>Formato OBJ + MTL + Texturas:</strong> Arrastra <em>todos los archivos juntos</em> (el archivo <code>.obj</code>, el <code>.mtl</code> y las imágenes de textura <code>.jpg</code> o <code>.png</code>). El visor vinculará automáticamente las texturas en la memoria de tu navegador.",
    helpSec1Li3: "<strong>Formato STL / PLY:</strong> Muy habituales en tomografías médicas (TAC/CT) y resonancias.",
    helpSec2Title: "🔪 Herramienta de Sección y Corte Transversal",
    helpSec2Intro: "Esta herramienta es <strong>100% didáctica</strong>: no corta ni destruye tu archivo original.",
    helpSec2Li1: "<strong>Planos Anatómicos:</strong> Selecciona <em>Axial</em> (horizontal), <em>Sagital</em> (vertical medio) o <em>Coronal</em> (frontal).",
    helpSec2Li2: "<strong>Desplazamiento:</strong> Mueve el control deslizante para pasar de un extremo del hueso al otro y examinar las estructuras internas.",
    helpSec2Li3: "<strong>Tapa Sólida:</strong> La sección se rellena automáticamente con color medular para evitar el efecto de cáscara vacía.",
    helpSec2Li4: "<strong>Invertir:</strong> Haz clic en <em>\"Invertir Vista\"</em> para alternar entre ver la mitad anterior o la mitad posterior.",
    helpSec3Title: "🖱️ Controles de Cámara",
    helpSec3Li1: "<strong>Rotar:</strong> Clic izquierdo + arrastrar (o 1 dedo en pantallas táctiles).",
    helpSec3Li2: "<strong>Mover/Desplazar (Pan):</strong> Clic central (rueda del scroll) o Clic derecho + arrastrar.",
    helpSec3Li3: "<strong>Zoom:</strong> Rueda del ratón o pellizcar en pantalla táctil.",
    helpSec3Li4: "<strong>Mesa Giratoria:</strong> Botón en la barra superior para rotar 360° automáticamente (el zoom con la rueda no la detiene).",
    helpSec3Li5: "<strong>Centrar:</strong> Pulsa la tecla <kbd>Espacio</kbd> o el botón de centrar.",
    btnDismissHelp: "¡Entendido, empezar!",
    dropZoneTitle: "Suelta aquí tus archivos 3D",
    dropZoneDesc: "Arrastra tu archivo <code>.glb</code>, <code>.stl</code> o el grupo <code>.obj + .mtl + texturas</code>",
    toastScreenshot: "Captura guardada en alta resolución.",
    toastSlicerOn: "Herramienta de corte activada.",
    toastSlicerOff: "Herramienta de corte desactivada.",
    toastInvert: "Vista de corte invertida.",
    toastRotReset: "Orientación de la pieza restablecida (0°).",
    toastLoadError: "Error al cargar modelo:",
    // Modal Donaciones (Idéntico a Portal Ambystoma)
    donateModalBadge: "COMUNIDAD Y OPEN SOURCE",
    donateModalTitle: "Apoyar a Ambystoma Technologies",
    donateModalSubtitle: "Impulsando la ciencia abierta, herramientas gratuitas y tecnología de vanguardia",
    donateModalIntro: "En <strong>Ambystoma Technologies</strong>, además de desarrollar soluciones tecnológicas y científicas a medida, creemos firmemente en democratizar el acceso al conocimiento y la computación. Por ello, dedicamos gran parte de nuestro esfuerzo a crear y mantener <strong>herramientas 100% gratuitas y de código abierto (Open Source)</strong> para estudiantes, investigadores y laboratorios de todo el mundo.<br><br>Las donaciones nos permiten costear servidores, acelerar nuevas utilidades públicas y mantener vivas y actualizadas las herramientas disponibles. ¡Tu aporte voluntario hace una gran diferencia en la comunidad!",
    donateGlobalRegion: "De cualquier parte del mundo",
    donateGlobalTitle: "PayPal Internacional",
    donateGlobalLabel: "Cuenta / Correo de PayPal:",
    donateCopyEmail: "Copiar Correo",
    donateCopied: "¡Copiado! ✓",
    donateOpenPaypal: "Ir a PayPal ↗",
    donateArgRegion: "Desde Argentina",
    donateArgTitle: "Mercado Pago",
    donateArgSubLabel: "Aporte mensual automático:",
    donateArgSubDesc: "Apoya mes a mes de forma automática el desarrollo de herramientas científicas gratuitas y Open Source de Ambystoma Technologies. Puedes pausar o cancelar cuando quieras.",
    donateMpBtn: "💙 Aportar mensualmente con Mercado Pago ↗",
    donateArgOnceLabel: "O donación por única vez (Alias):",
    donateCopyAlias: "Copiar Alias",
    donateFooterNote: "💡 Muchas gracias por apoyar la investigación científica independiente y el desarrollo tecnológico latinoamericano.",
    donateCryptoRegion: "Descentralizado / Web3",
    donateCryptoTitle: "Criptomonedas",
    donateCryptoTabBtc: "Bitcoin (BTC)",
    donateCryptoTabEth: "Ethereum (ETH)",
    donateCryptoBtcLabel: "Dirección BTC (Native SegWit · BIP-84):",
    donateCryptoEthLabel: "Dirección ETH (Red Ethereum · ERC-20):",
    donateCopyBtc: "Copiar Dirección BTC",
    donateCopyEth: "Copiar Dirección ETH",
    donateCryptoBtcWarn: "<strong>AVISO DE SEGURIDAD:</strong> Envía únicamente Bitcoin (BTC) a esta dirección (formato Native SegWit BIP-84). Si no envías con la configuración exacta, los fondos jamás llegarán a destino y se perderán.",
    donateCryptoEthWarn: "<strong>AVISO DE SEGURIDAD:</strong> Envía únicamente Ethereum (ETH) a esta dirección (red Ethereum ERC-20). Si no envías con la configuración exacta, los fondos jamás llegarán a destino y se perderán."
  },
  en: {
    pageTitle: "Anatomical 3D Viewer | Didactic Cross-Section & Slicing Tool",
    logoBadge: "3D Didactic",
    logoSubtitle: "Anatomical viewer with cross-section slicing",
    btnDonate: "Donate",
    btnTurntable: "Turntable",
    btnTurntableStop: "Stop Turntable",
    btnTurntableTitle: "Continuously rotate the specimen 360° (click viewport or press again to stop)",
    btnLoadModel: "Load 3D Model",
    btnLoadModelTitle: "Upload 3D file with or without textures",
    btnSamples: "Sample Models",
    btnSamplesTitle: "Open anatomical sample models gallery",
    btnResetViewTitle: "Center camera (Space)",
    btnScreenshotTitle: "Capture high-resolution screenshot",
    btnFullscreenTitle: "Fullscreen (F)",
    btnHelpTitle: "Didactic instructions",
    panelTitle: "Section & Slicing Tool",
    toggleSlicerTitle: "Enable / Disable slicing plane",
    groupSlicerTitle: "Slicing Tools",
    lblPlane: "Anatomical Plane",
    planeAxial: "Axial",
    planeAxialTitle: "Horizontal cut (Superior/Inferior)",
    planeSagital: "Sagittal",
    planeSagitalTitle: "Sagittal longitudinal cut (Left/Right)",
    planeCoronal: "Coronal",
    planeCoronalTitle: "Coronal longitudinal cut (Anterior/Posterior)",
    planeCustom: "Free",
    planeCustomTitle: "Custom angular tilt",
    lblAngleX: "X Tilt (°)",
    lblAngleZ: "Z Tilt (°)",
    lblSlicePos: "Slice Position",
    tickStart: "Start",
    tickMid: "Middle",
    tickEnd: "End",
    btnStepPrev: "◀ Prev",
    btnStepNext: "Next ▶",
    btnInvertSlice: "Invert View",
    lblShowHelper: "Show guide slicing plane",
    lblHelperOpacity: "Guide plane opacity",
    tickCrystal: "0% (Clear glass)",
    btnPlayScan: "Play Continuous Scan",
    btnPauseScan: "Pause Scan",
    groupRotationTitle: "Rotation Tools",
    lblModelOrientation: "Model Orientation",
    lblAxisX: "Vertical Tilt",
    lblAxisZ: "Frontal Roll",
    axisXTag: "X Axis",
    axisZTag: "Z Axis",
    lblVisualMode: "Visual Mode:",
    modeRealistic: "Realistic",
    modeClay: "Clay",
    modeXray: "X-Ray",
    modeWireframe: "Wireframe",
    lblLight: "Light:",
    infoModelPrefix: "Model:",
    infoPolyPrefix: "Polygons:",
    infoPolyCalc: "Polygons: Calculating...",
    btnMobileTools: "Tools",
    samplesModalTitle: "Anatomical Sample Models",
    samplesModalSub: "Select a bone specimen to load into the didactic 3D viewer",
    filterAll: "All (8)",
    filterBirds: "🦅 Birds (2)",
    filterMammals: "🐺 Mammals (4)",
    filterFish: "🐟 Fish (2)",
    samplesFooterHint: "💡 You can also upload your own 3D models and textures using \"Load 3D Model\"",
    btnClose: "Close",
    btnExamineSample: "Examine this sample",
    helpModalTitle: "Guide for Teachers & Students",
    companyBadge: "Official Development",
    companyTitle: "This viewer was developed by Ambystoma Technologies",
    contactEmailLabel: "Contact email:",
    btnContactEmail: "Contact via Email",
    helpSec1Title: "🦴 How to load your 3D models and textures?",
    helpSec1Intro: "Drag and drop any file directly onto the window, or click <strong>\"Load 3D Model\"</strong>:",
    helpSec1Li1: "<strong>GLB / GLTF Format:</strong> Recommended. Packs the 3D mesh and all textures in a single file.",
    helpSec1Li2: "<strong>OBJ + MTL + Textures:</strong> Drag <em>all files together</em> (<code>.obj</code>, <code>.mtl</code>, and <code>.jpg</code>/<code>.png</code> textures). The viewer links textures automatically in browser memory.",
    helpSec1Li3: "<strong>STL / PLY Format:</strong> Standard for medical CT scans, MRI models, and 3D prints.",
    helpSec2Title: "🔪 Cross-Section & Slicing Tool",
    helpSec2Intro: "This tool is <strong>100% didactic</strong>: it never modifies or destroys your original file.",
    helpSec2Li1: "<strong>Anatomical Planes:</strong> Choose <em>Axial</em> (horizontal), <em>Sagittal</em> (mid-vertical), or <em>Coronal</em> (frontal).",
    helpSec2Li2: "<strong>Scrubbing:</strong> Drag the slider to sweep through the specimen and inspect internal anatomy.",
    helpSec2Li3: "<strong>Solid Cap:</strong> Cross-sections are automatically filled to avoid hollow-shell artifacts.",
    helpSec2Li4: "<strong>Invert:</strong> Click <em>\"Invert View\"</em> to toggle between anterior and posterior halves.",
    helpSec3Title: "🖱️ Camera Controls",
    helpSec3Li1: "<strong>Rotate:</strong> Left-click + drag (or 1 finger on touchscreens).",
    helpSec3Li2: "<strong>Pan:</strong> Middle-click or Right-click + drag.",
    helpSec3Li3: "<strong>Zoom:</strong> Mouse wheel or pinch-to-zoom.",
    helpSec3Li4: "<strong>Turntable:</strong> Top bar button for automatic 360° rotation (scroll zoom won't stop it).",
    helpSec3Li5: "<strong>Center:</strong> Press <kbd>Space</kbd> or click the reset view button.",
    btnDismissHelp: "Got it, let's start!",
    dropZoneTitle: "Drop your 3D files here",
    dropZoneDesc: "Drag your <code>.glb</code>, <code>.stl</code> or <code>.obj + .mtl + textures</code> group",
    toastScreenshot: "High-resolution screenshot saved.",
    toastSlicerOn: "Slicing tool enabled.",
    toastSlicerOff: "Slicing tool disabled.",
    toastInvert: "Slice view inverted.",
    toastRotReset: "Specimen orientation reset (0°).",
    toastLoadError: "Error loading model:",
    // Donate Modal (Identical to Portal Ambystoma)
    donateModalBadge: "COMMUNITY & OPEN SOURCE",
    donateModalTitle: "Support Ambystoma Technologies",
    donateModalSubtitle: "Empowering open science, free tools, and tailored deep-tech solutions",
    donateModalIntro: "At <strong>Ambystoma Technologies</strong>, alongside developing custom hardware and software solutions, we believe in democratizing access to science and computing. That is why we actively build and maintain <strong>100% free and Open Source tools</strong> for researchers, students, and lab professionals worldwide.<br><br>Donations directly fund infrastructure, ensure continuous maintenance, and empower us to keep creating public tools for everyone. Every contribution drives open science forward!",
    donateGlobalRegion: "Anywhere in the world",
    donateGlobalTitle: "PayPal International",
    donateGlobalLabel: "PayPal Account / Email:",
    donateCopyEmail: "Copy Email",
    donateCopied: "Copied! ✓",
    donateOpenPaypal: "Open PayPal ↗",
    donateArgRegion: "From Argentina",
    donateArgTitle: "Mercado Pago",
    donateArgSubLabel: "Automatic monthly contribution:",
    donateArgSubDesc: "Automatically support the development of free & Open Source scientific tools by Ambystoma Technologies every month. Pause or cancel anytime.",
    donateMpBtn: "💙 Support Monthly via Mercado Pago ↗",
    donateArgOnceLabel: "Or one-time donation (Alias):",
    donateCopyAlias: "Copy Alias",
    donateFooterNote: "💡 Thank you for empowering Latin American deep tech and open scientific research.",
    donateCryptoRegion: "Decentralized / Web3",
    donateCryptoTitle: "Cryptocurrency",
    donateCryptoTabBtc: "Bitcoin (BTC)",
    donateCryptoTabEth: "Ethereum (ETH)",
    donateCryptoBtcLabel: "BTC Address (Native SegWit · BIP-84):",
    donateCryptoEthLabel: "ETH Address (Ethereum Network · ERC-20):",
    donateCopyBtc: "Copy BTC Address",
    donateCopyEth: "Copy ETH Address",
    donateCryptoBtcWarn: "<strong>SECURITY WARNING:</strong> Send only Bitcoin (BTC) to this address (Native SegWit BIP-84 format). If you do not send using the exact configuration, the funds will never reach their destination and will be lost.",
    donateCryptoEthWarn: "<strong>SECURITY WARNING:</strong> Send only Ethereum (ETH) to this address (Ethereum ERC-20 network). If you do not send using the exact configuration, the funds will never reach their destination and will be lost."
  }
};

let currentLang = 'es';

function t(key) {
  return (VISOR3D_I18N[currentLang] && VISOR3D_I18N[currentLang][key]) || VISOR3D_I18N.es[key] || key;
}

function setLanguage(lang, savePreference = false) {
  if (!VISOR3D_I18N[lang]) lang = 'es';
  currentLang = lang;
  window.currentLang = lang;
  document.documentElement.lang = lang;
  if (savePreference) {
    localStorage.setItem('visor3d_lang_v2', lang);
  }

  const dict = VISOR3D_I18N[lang];
  if (dict.pageTitle) document.title = dict.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    if (dict[key] !== undefined) {
      el.title = dict[key];
    }
  });

  const btnEn = document.getElementById('btn-lang-en');
  const btnEs = document.getElementById('btn-lang-es');
  if (btnEn && btnEs) {
    btnEn.classList.toggle('active', lang === 'en');
    btnEs.classList.toggle('active', lang === 'es');
  }

  window.dispatchEvent(new CustomEvent('ambystoma-lang-change', { detail: { lang } }));
}

function openDonateModal() {
  const modal = document.getElementById('donate-modal');
  if (modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closeDonateModal() {
  const modal = document.getElementById('donate-modal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }
}

function closeDonateModalOnBackdrop(event) {
  if (event.target.id === 'donate-modal') {
    closeDonateModal();
  }
}

function switchCryptoTab(crypto) {
  const modal = document.getElementById('donate-modal');
  if (!modal) return;
  modal.querySelectorAll('.donate-crypto-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-crypto') === crypto);
  });
  modal.querySelectorAll('.donate-crypto-panel').forEach(panel => {
    panel.classList.toggle('active', panel.getAttribute('data-crypto-panel') === crypto);
  });
}

function copyToClipboard(text, btnElement, successMsg, originalMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(showSuccess).catch(fallback);
  } else {
    fallback();
  }

  function fallback() {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showSuccess();
    } catch (err) {
      alert('Error: ' + text);
    }
    document.body.removeChild(textarea);
  }

  function showSuccess() {
    if (!btnElement) return;
    btnElement.classList.add('copied');
    const textSpan = btnElement.querySelector('span');
    const okText = t('donateCopied') || (currentLang === 'en' ? 'Copied! ✓' : '¡Copiado! ✓');
    if (textSpan) textSpan.textContent = okText;
    setTimeout(() => {
      btnElement.classList.remove('copied');
      if (textSpan) {
        const key = textSpan.getAttribute('data-i18n');
        if (key && VISOR3D_I18N[currentLang] && VISOR3D_I18N[currentLang][key]) {
          textSpan.innerHTML = VISOR3D_I18N[currentLang][key];
        } else {
          textSpan.textContent = originalMsg;
        }
      }
    }, 2200);
  }
}

window.t = t;
window.setLanguage = setLanguage;
window.currentLang = currentLang;
window.openDonateModal = openDonateModal;
window.closeDonateModal = closeDonateModal;
window.closeDonateModalOnBackdrop = closeDonateModalOnBackdrop;
window.switchCryptoTab = switchCryptoTab;
window.copyToClipboard = copyToClipboard;

document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('visor3d_lang_v2');
  setLanguage(saved === 'en' ? 'en' : 'es', false);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDonateModal();
  }
});
