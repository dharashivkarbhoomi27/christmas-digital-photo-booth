/* ==========================================================================
   Christmas Magic – Digital Photo Booth
   Complete Vanilla JS Studio, Canvas Editor, Strip Generator & Local Gallery
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'christmas_magic_gallery_v1';

  /* ==================== CATALOG DEFINITIONS ==================== */
  const TEMPLATES = [
    {
      id: 'classic-red',
      name: 'Classic Christmas Red',
      desc: 'Velvet burgundy mat & gold filigree',
      previewBg: 'linear-gradient(135deg, #7f1524, #4c0913)',
      accent: '#f5d77f',
      matTop: '#6b0f1a',
      matBottom: '#43070f',
      borderOuter: '#f5d77f',
      borderInner: '#d4af37',
      textColor: '#f5d77f',
      badge: '✦ HOLIDAY EDITION ✦',
      icon: '🎄'
    },
    {
      id: 'winter-wonderland',
      name: 'Winter Wonderland',
      desc: 'Frosty sapphire & crystal snowflakes',
      previewBg: 'linear-gradient(135deg, #163d61, #0c233a)',
      accent: '#dff3ff',
      matTop: '#123352',
      matBottom: '#0a1f33',
      borderOuter: '#dff3ff',
      borderInner: '#8cc9f0',
      textColor: '#eaf7ff',
      badge: '❄ WINTER MAGIC ❄',
      icon: '❄'
    },
    {
      id: 'santas-workshop',
      name: "Santa's Workshop",
      desc: 'Peppermint stripes & evergreen trim',
      previewBg: 'linear-gradient(135deg, #164835, #8b1526)',
      accent: '#faf4e8',
      matTop: '#133d2d',
      matBottom: '#0b261c',
      borderOuter: '#c41e3a',
      borderInner: '#f5d77f',
      textColor: '#faf4e8',
      badge: '★ NORTH POLE STUDIO ★',
      icon: '🎅'
    },
    {
      id: 'golden-christmas',
      name: 'Golden Christmas',
      desc: 'Champagne gold shimmer & starbursts',
      previewBg: 'linear-gradient(135deg, #b8860b, #6f4e04)',
      accent: '#fff3c4',
      matTop: '#7d5a08',
      matBottom: '#4a3403',
      borderOuter: '#fff3c4',
      borderInner: '#d4af37',
      textColor: '#fff3c4',
      badge: '✧ GOLDEN MEMORIES ✧',
      icon: '✨'
    },
    {
      id: 'minimal-snowfall',
      name: 'Minimal Snowfall',
      desc: 'Archival cream mat & delicate gold rule',
      previewBg: 'linear-gradient(135deg, #faf4e8, #e6d8be)',
      accent: '#6b0f1a',
      matTop: '#faf4e8',
      matBottom: '#efe4cf',
      borderOuter: '#d4af37',
      borderInner: '#8b1526',
      textColor: '#6b0f1a',
      badge: '❅ DECEMBER 2026 ❅',
      icon: '🤍'
    }
  ];

  const FRAMES = [
    { id: 'none', name: 'No Frame', desc: 'Clean template border', src: null, icon: '◻' },
    { id: 'classic-holly', name: 'Holly & Gold', desc: 'Corner holly leaves', src: 'assets/frames/classic-holly.svg', icon: '🌿' },
    { id: 'velvet-pine', name: 'Pine Garland', desc: 'Ornaments & pine swag', src: 'assets/frames/velvet-pine.svg', icon: '🎀' },
    { id: 'frost-crystal', name: 'Frost Crystal', desc: 'Icy corner snowflakes', src: 'assets/frames/frost-crystal.svg', icon: '❄' },
    { id: 'candy-workshop', name: 'Candy Cane', desc: 'Peppermint border', src: 'assets/frames/candy-workshop.svg', icon: '🍬' },
    { id: 'starlight-gold', name: 'Starlight Gold', desc: 'Golden star trim', src: 'assets/frames/starlight-gold.svg', icon: '⭐' }
  ];

  const STICKERS = [
    { id: 'santa-hat', name: 'Santa Hat', src: 'assets/stickers/santa-hat.svg' },
    { id: 'santa-hat-sparkle', name: 'Gold Santa Hat', src: 'assets/stickers/santa-hat-sparkle.svg' },
    { id: 'reindeer-antlers', name: 'Reindeer Antlers', src: 'assets/stickers/reindeer-antlers.svg' },
    { id: 'reindeer-nose', name: 'Rudolph Nose', src: 'assets/stickers/reindeer-nose.svg' },
    { id: 'snowflake-gold', name: 'Gold Snowflake', src: 'assets/stickers/snowflake-gold.svg' },
    { id: 'snowflake-frost', name: 'Frost Snowflake', src: 'assets/stickers/snowflake-frost.svg' },
    { id: 'christmas-tree', name: 'Christmas Tree', src: 'assets/stickers/christmas-tree.svg' },
    { id: 'jingle-bells', name: 'Jingle Bells', src: 'assets/stickers/jingle-bells.svg' },
    { id: 'candy-cane', name: 'Candy Cane', src: 'assets/stickers/candy-cane.svg' },
    { id: 'gift-box', name: 'Gift Box', src: 'assets/stickers/gift-box.svg' },
    { id: 'holly-berries', name: 'Holly Berries', src: 'assets/stickers/holly-berries.svg' },
    { id: 'merry-christmas', name: 'Merry Banner', src: 'assets/stickers/merry-christmas.svg' }
  ];

  const FILTERS = [
    { id: 'original', name: 'Original', desc: 'Natural studio color', dot: 'linear-gradient(135deg, #3c7a62, #8b1526)' },
    { id: 'warm-christmas', name: 'Warm Christmas', desc: 'Cozy hearth amber', dot: 'linear-gradient(135deg, #e08d3c, #8b1526)' },
    { id: 'vintage', name: 'Vintage', desc: 'Nostalgic holiday film', dot: 'linear-gradient(135deg, #b8986b, #523b24)' },
    { id: 'snow-effect', name: 'Snow Effect', desc: 'Crisp winter & snowfall', dot: 'linear-gradient(135deg, #bfe7ff, #275882)' },
    { id: 'bw', name: 'Black & White', desc: 'Timeless monochrome', dot: 'linear-gradient(135deg, #e6e6e6, #2b2b2b)' },
    { id: 'festive-glow', name: 'Festive Glow', desc: 'Warm holiday bokeh', dot: 'linear-gradient(135deg, #f5d77f, #c41e3a)' }
  ];

  /* ==================== APPLICATION STATE ==================== */
  const state = {
    currentView: 'home',
    captureMode: 'single', // 'single' | 'strip'
    stripCount: 3,         // 3 | 4
    stream: null,
    cameras: [],
    activeDeviceId: '',
    mirrorCamera: true,
    isCountingDown: false,
    singlePhotoSrc: null,
    stripPhotos: [null, null, null],

    // Editor state
    editorMode: 'single',  // 'single' | 'strip'
    sourceImages: [],      // HTMLImageElement[]
    templateId: 'classic-red',
    frameId: 'none',
    filterId: 'original',
    captionText: 'Merry Christmas 2026',
    stickers: [],          // Array of { id, type:'image'|'text', src?, label, text?, color?, x, y, width, height, scale, rotation }
    selectedStickerId: null,
    history: [],

    // Asset cache & filter cache
    imageCache: new Map(),
    filterCache: new Map(),

    // Final exported PNG
    finalDataUrl: null,
    activeModalItemId: null,

    // Preferences
    snowEnabled: true,
    musicPlaying: false
  };

  /* ==================== DOM REFERENCES ==================== */
  const el = {
    loadingScreen: document.getElementById('loading-screen'),
    snowCanvas: document.getElementById('snowfall-canvas'),
    lightsContainer: document.getElementById('christmas-lights'),
    bgMusic: document.getElementById('bg-music'),
    btnToggleSnow: document.getElementById('btn-toggle-snow'),
    btnToggleMusic: document.getElementById('btn-toggle-music'),
    musicIcon: document.getElementById('music-icon'),
    musicLabel: document.getElementById('music-label'),
    navPills: document.querySelectorAll('.nav-pill'),
    navEditorBtn: document.getElementById('nav-editor-btn'),
    galleryBadge: document.getElementById('gallery-badge'),
    views: document.querySelectorAll('.view'),

    // Home
    homeTemplatesGrid: document.getElementById('home-templates-grid'),
    btnStartBooth: document.getElementById('btn-start-booth'),
    btnViewGallery: document.getElementById('btn-view-gallery'),
    quickSingleMode: document.getElementById('quick-single-mode'),
    quickStripMode: document.getElementById('quick-strip-mode'),

    // Studio
    captureModeBtns: document.querySelectorAll('[data-capture-mode]'),
    stripCountGroup: document.getElementById('strip-count-group'),
    stripCountBtns: document.querySelectorAll('[data-strip-count]'),
    cameraSelect: document.getElementById('camera-select'),
    btnSwitchCamera: document.getElementById('btn-switch-camera'),
    btnToggleMirror: document.getElementById('btn-toggle-mirror'),
    studioTemplateSelect: document.getElementById('studio-template-select'),
    studioTemplateOverlay: document.getElementById('studio-template-overlay'),
    studioActiveTemplateName: document.getElementById('studio-active-template-name'),
    webcamVideo: document.getElementById('webcam-video'),
    capturedPreviewImg: document.getElementById('captured-preview-img'),
    countdownOverlay: document.getElementById('countdown-overlay'),
    countdownNumber: document.getElementById('countdown-number'),
    countdownCaption: document.getElementById('countdown-caption'),
    flashOverlay: document.getElementById('flash-overlay'),
    cameraStatePanel: document.getElementById('camera-state-panel'),
    cameraStateTitle: document.getElementById('camera-state-title'),
    cameraStateMessage: document.getElementById('camera-state-message'),
    btnEnableCamera: document.getElementById('btn-enable-camera'),
    uploadPhotoInput: document.getElementById('upload-photo-input'),
    uploadPhotoInputSecondary: document.getElementById('upload-photo-input-secondary'),
    singleControls: document.getElementById('single-controls'),
    btnCapture: document.getElementById('btn-capture'),
    btnCaptureText: document.getElementById('btn-capture-text'),
    btnRetake: document.getElementById('btn-retake'),
    btnContinueEditor: document.getElementById('btn-continue-editor'),
    singleTipsPanel: document.getElementById('single-tips-panel'),
    stripProgressPanel: document.getElementById('strip-progress-panel'),
    stripProgressBadge: document.getElementById('strip-progress-badge'),
    stripSlotsList: document.getElementById('strip-slots-list'),
    btnStartStripSequence: document.getElementById('btn-start-strip-sequence'),
    btnClearStrip: document.getElementById('btn-clear-strip'),
    btnBuildStrip: document.getElementById('btn-build-strip'),

    // Editor
    editorModeBadge: document.getElementById('editor-mode-badge'),
    editorCanvas: document.getElementById('editor-canvas'),
    btnUndo: document.getElementById('btn-undo'),
    btnResetEdits: document.getElementById('btn-reset-edits'),
    btnEditorRetake: document.getElementById('btn-editor-retake'),
    btnFinishPhoto: document.getElementById('btn-finish-photo'),
    stickerInspector: document.getElementById('sticker-inspector'),
    inspectorItemName: document.getElementById('inspector-item-name'),
    propScale: document.getElementById('prop-scale'),
    propRotation: document.getElementById('prop-rotation'),
    btnPropFront: document.getElementById('btn-prop-front'),
    btnPropDuplicate: document.getElementById('btn-prop-duplicate'),
    btnPropDelete: document.getElementById('btn-prop-delete'),
    editorTabs: document.querySelectorAll('.editor-tab'),
    editorTabPanels: document.querySelectorAll('.editor-tab-panel'),
    templateCaptionInput: document.getElementById('template-caption-input'),
    editorTemplatesList: document.getElementById('editor-templates-list'),
    editorFramesList: document.getElementById('editor-frames-list'),
    stickersPalette: document.getElementById('stickers-palette'),
    customTextInput: document.getElementById('custom-text-input'),
    customTextColor: document.getElementById('custom-text-color'),
    btnAddCustomText: document.getElementById('btn-add-custom-text'),
    filtersList: document.getElementById('filters-list'),

    // Final
    finalPreviewImg: document.getElementById('final-preview-img'),
    btnDownloadPng: document.getElementById('btn-download-png'),
    btnSaveGallery: document.getElementById('btn-save-gallery'),
    btnSharePhoto: document.getElementById('btn-share-photo'),
    btnEditAgain: document.getElementById('btn-edit-again'),
    btnRetakeFinal: document.getElementById('btn-retake-final'),
    btnGotoGalleryFinal: document.getElementById('btn-goto-gallery-final'),

    // Gallery
    galleryGrid: document.getElementById('gallery-grid'),
    galleryEmpty: document.getElementById('gallery-empty'),
    gallerySubtitle: document.getElementById('gallery-subtitle'),
    btnGalleryNew: document.getElementById('btn-gallery-new'),
    btnGalleryClear: document.getElementById('btn-gallery-clear'),
    btnEmptyStart: document.getElementById('btn-empty-start'),

    // Modals & Toast
    galleryModal: document.getElementById('gallery-modal'),
    modalPhotoTitle: document.getElementById('modal-photo-title'),
    modalPhotoMeta: document.getElementById('modal-photo-meta'),
    modalPreviewImg: document.getElementById('modal-preview-img'),
    modalBtnDownload: document.getElementById('modal-btn-download'),
    modalBtnShare: document.getElementById('modal-btn-share'),
    modalBtnDelete: document.getElementById('modal-btn-delete'),
    confirmModal: document.getElementById('confirm-modal'),
    confirmTitle: document.getElementById('confirm-title'),
    confirmMessage: document.getElementById('confirm-message'),
    confirmCancel: document.getElementById('confirm-cancel'),
    confirmOk: document.getElementById('confirm-ok'),
    toastContainer: document.getElementById('toast-container')
  };

  /* ==================== UTILITIES ==================== */
  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;
    const icon = type === 'error' ? '⚠' : '✦';
    toast.innerHTML = `<span aria-hidden="true">${icon}</span><span></span>`;
    toast.querySelector('span:last-child').textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 220ms ease, transform 220ms ease';
      setTimeout(() => toast.remove(), 240);
    }, 3200);
  }

  function loadImage(src) {
    if (!src) return Promise.resolve(null);
    if (state.imageCache.has(src)) {
      return Promise.resolve(state.imageCache.get(src));
    }
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        state.imageCache.set(src, img);
        resolve(img);
      };
      img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
      img.src = src;
    });
  }

  function uid() {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function getTemplate(id) {
    return TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
  }

  function getFrame(id) {
    return FRAMES.find((f) => f.id === id) || FRAMES[0];
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /* ==================== AMBIENT LIGHTS & SNOWFALL ==================== */
  function initChristmasLights() {
    const colors = ['bulb-gold', 'bulb-red', 'bulb-emerald', 'bulb-frost'];
    const count = 28;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const bulb = document.createElement('span');
      bulb.className = `light-bulb ${colors[i % colors.length]}`;
      frag.appendChild(bulb);
    }
    el.lightsContainer.appendChild(frag);
  }

  function initSnowfall() {
    const canvas = el.snowCanvas;
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const flakes = Array.from({ length: 85 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 3.1,
      vy: 0.45 + Math.random() * 1.15,
      vx: (Math.random() - 0.5) * 0.55,
      alpha: 0.25 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2
    }));

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function tick() {
      ctx.clearRect(0, 0, width, height);
      if (state.snowEnabled) {
        for (const f of flakes) {
          f.phase += 0.015;
          f.x += f.vx + Math.sin(f.phase) * 0.35;
          f.y += f.vy;
          if (f.y > height + 8) {
            f.y = -8;
            f.x = Math.random() * width;
          }
          if (f.x > width + 8) f.x = -8;
          if (f.x < -8) f.x = width + 8;

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 250, 240, ${f.alpha})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(tick);
    }
    tick();
  }

  /* ==================== SOUND EFFECTS & MUSIC ==================== */
  let audioCtx = null;

  function playShutterChime(type = 'tick') {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      const now = audioCtx.currentTime;

      if (type === 'shutter') {
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(1320, now + 0.09);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.19);
      } else {
        osc.frequency.setValueAtTime(660, now);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.13);
      }
    } catch {
      // Ignore WebAudio restrictions cleanly
    }
  }

  async function toggleMusic() {
    if (state.musicPlaying) {
      el.bgMusic.pause();
      state.musicPlaying = false;
      el.musicIcon.textContent = '🔇';
      el.musicLabel.textContent = 'Music Off';
      el.btnToggleMusic.classList.remove('active');
      el.btnToggleMusic.setAttribute('aria-pressed', 'false');
    } else {
      try {
        el.bgMusic.volume = 0.42;
        await el.bgMusic.play();
        state.musicPlaying = true;
        el.musicIcon.textContent = '🎵';
        el.musicLabel.textContent = 'Music On';
        el.btnToggleMusic.classList.add('active');
        el.btnToggleMusic.setAttribute('aria-pressed', 'true');
        showToast('Holiday music playing');
      } catch {
        showToast('Unable to start background music in this browser.', 'error');
      }
    }
  }

  /* ==================== NAVIGATION ==================== */
  function navigateTo(viewName) {
    if (viewName === 'editor' && state.sourceImages.length === 0) {
      showToast('Capture or upload a photo first to open the editor.', 'error');
      return;
    }

    state.currentView = viewName;
    el.views.forEach((v) => v.classList.toggle('active', v.id === `view-${viewName}`));
    el.navPills.forEach((pill) => pill.classList.toggle('active', pill.dataset.nav === viewName));

    if (viewName === 'studio') {
      if (!state.stream && !state.singlePhotoSrc) {
        startCamera();
      }
      updateStudioTemplateUI();
    } else if (viewName === 'gallery') {
      renderGallery();
    } else if (viewName === 'editor') {
      renderEditorCanvas();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==================== HOME RENDERING ==================== */
  function renderHomeTemplates() {
    el.homeTemplatesGrid.innerHTML = TEMPLATES.map((tpl) => `
      <button type="button" class="home-template-card" data-launch-template="${tpl.id}">
        <div class="template-swatch" style="background: ${tpl.previewBg}; border: 2px solid ${tpl.accent};">
          <div class="template-swatch-inner">${tpl.icon}</div>
          <div class="template-swatch-tag" style="color: ${tpl.textColor};">${tpl.name}</div>
        </div>
        <div>
          <strong>${tpl.name}</strong>
          <span>${tpl.desc}</span>
        </div>
      </button>
    `).join('');

    el.homeTemplatesGrid.querySelectorAll('[data-launch-template]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveTemplate(btn.dataset.launchTemplate);
        navigateTo('studio');
        showToast(`Selected template: ${getTemplate(state.templateId).name}`);
      });
    });
  }

  function setActiveTemplate(templateId) {
    state.templateId = templateId;
    el.studioTemplateSelect.value = templateId;
    updateStudioTemplateUI();
  }

  function updateStudioTemplateUI() {
    const tpl = getTemplate(state.templateId);
    el.studioTemplateOverlay.className = `studio-template-overlay tpl-${tpl.id}`;
    el.studioActiveTemplateName.textContent = tpl.name;
  }

  /* ==================== CAMERA STUDIO & CAPTURE ==================== */
  async function populateCameraDevices() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      state.cameras = devices.filter((d) => d.kind === 'videoinput');
      el.cameraSelect.innerHTML = '';

      if (state.cameras.length === 0) {
        const opt = document.createElement('option');
        opt.value = '';
        opt.textContent = 'No camera detected';
        el.cameraSelect.appendChild(opt);
        el.btnSwitchCamera.disabled = true;
        return;
      }

      state.cameras.forEach((cam, idx) => {
        const opt = document.createElement('option');
        opt.value = cam.deviceId;
        opt.textContent = cam.label || `Camera ${idx + 1}`;
        el.cameraSelect.appendChild(opt);
      });

      if (state.activeDeviceId) {
        el.cameraSelect.value = state.activeDeviceId;
      }
      el.btnSwitchCamera.disabled = state.cameras.length < 2;
    } catch {
      // Ignore enumerate failure
    }
  }

  function stopCameraStream() {
    if (state.stream) {
      state.stream.getTracks().forEach((track) => track.stop());
      state.stream = null;
    }
  }

  async function startCamera(deviceId = '') {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showCameraError(
        'Camera API Unavailable',
        'Your browser or connection does not support live webcam access. Use HTTPS or localhost, or upload a photo below.'
      );
      return;
    }

    stopCameraStream();
    el.cameraStateTitle.textContent = 'Connecting Camera…';
    el.cameraStateMessage.textContent = 'Please approve camera permission in your browser prompt.';

    try {
      const constraints = {
        video: deviceId
          ? { deviceId: { exact: deviceId }, width: { ideal: 1280 }, height: { ideal: 960 } }
          : { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      state.stream = stream;

      const track = stream.getVideoTracks()[0];
      if (track && track.getSettings) {
        state.activeDeviceId = track.getSettings().deviceId || deviceId;
      }

      el.webcamVideo.srcObject = stream;
      el.webcamVideo.classList.toggle('mirrored', state.mirrorCamera);
      await el.webcamVideo.play().catch(() => {});

      el.cameraStatePanel.classList.add('hidden');
      el.capturedPreviewImg.classList.add('hidden');
      el.webcamVideo.classList.remove('hidden');

      el.btnCapture.disabled = false;
      el.btnStartStripSequence.disabled = false;

      await populateCameraDevices();
      showToast('Camera connected & ready!');
    } catch (err) {
      let title = 'Camera Permission Needed';
      let msg = 'Please allow camera access in your browser settings and click Enable Camera.';

      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        title = 'Camera Permission Denied';
        msg = 'Camera permission was blocked. Click the camera/lock icon in your browser address bar to allow access, then retry — or upload a photo below.';
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        title = 'No Camera Found';
        msg = 'No webcam was detected on this device. Connect a camera or upload a photo from your device to create your keepsake.';
      } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
        title = 'Camera In Use';
        msg = 'Another app appears to be using your camera. Close it and click Enable Camera again.';
      }
      showCameraError(title, msg);
    }
  }

  function showCameraError(title, msg) {
    el.cameraStateTitle.textContent = title;
    el.cameraStateMessage.textContent = msg;
    el.cameraStatePanel.classList.remove('hidden');
    el.btnCapture.disabled = true;
    el.btnStartStripSequence.disabled = true;
  }

  function setCaptureMode(mode) {
    state.captureMode = mode;
    el.captureModeBtns.forEach((b) => b.classList.toggle('active', b.dataset.captureMode === mode));
    el.stripCountGroup.classList.toggle('hidden', mode !== 'strip');
    el.stripProgressPanel.classList.toggle('hidden', mode !== 'strip');
    el.singleTipsPanel.classList.toggle('hidden', mode === 'strip');
    el.singleControls.classList.toggle('hidden', mode === 'strip');

    if (mode === 'strip') {
      resetStripSlots();
    } else {
      resetSinglePreview();
    }
  }

  function setStripCount(count) {
    state.stripCount = count;
    el.stripCountBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.stripCount) === count));
    resetStripSlots();
  }

  function resetSinglePreview() {
    state.singlePhotoSrc = null;
    el.capturedPreviewImg.classList.add('hidden');
    el.webcamVideo.classList.remove('hidden');
    el.btnRetake.classList.add('hidden');
    el.btnContinueEditor.classList.add('hidden');
    el.btnCapture.classList.remove('hidden');
    el.btnCapture.disabled = !state.stream;
  }

  function resetStripSlots() {
    state.stripPhotos = Array(state.stripCount).fill(null);
    renderStripSlots();
  }

  function renderStripSlots() {
    const filledCount = state.stripPhotos.filter(Boolean).length;
    el.stripProgressBadge.textContent = `${filledCount} / ${state.stripCount}`;

    el.stripSlotsList.innerHTML = state.stripPhotos.map((src, idx) => {
      if (src) {
        return `
          <div class="strip-slot-card filled">
            <img src="${src}" alt="Strip shot ${idx + 1}" />
            <button type="button" class="slot-retake-btn" data-retake-slot="${idx}">Retake</button>
          </div>
        `;
      }
      return `
        <div class="strip-slot-card">
          <span>Shot ${idx + 1}</span>
        </div>
      `;
    }).join('');

    el.stripSlotsList.querySelectorAll('[data-retake-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slotIdx = Number(btn.dataset.retakeSlot);
        captureSingleStripSlot(slotIdx);
      });
    });

    el.btnClearStrip.classList.toggle('hidden', filledCount === 0);
    el.btnBuildStrip.classList.toggle('hidden', filledCount < state.stripCount);
    el.btnStartStripSequence.disabled = !state.stream || state.isCountingDown;
    el.btnStartStripSequence.textContent = filledCount > 0 && filledCount < state.stripCount
      ? `🎞 Capture Remaining (${state.stripCount - filledCount})`
      : '🎞 Start Strip Countdown';
  }

  async function runCountdown(caption = 'Get Ready!') {
    state.isCountingDown = true;
    el.countdownCaption.textContent = caption;
    el.countdownOverlay.classList.remove('hidden');

    for (let sec = 3; sec >= 1; sec--) {
      el.countdownNumber.textContent = String(sec);
      playShutterChime('tick');
      await sleep(920);
    }

    el.countdownNumber.textContent = '✨';
    el.countdownCaption.textContent = 'Smile!';
    await sleep(220);

    el.countdownOverlay.classList.add('hidden');
    triggerFlash();
    playShutterChime('shutter');
    state.isCountingDown = false;
  }

  function triggerFlash() {
    el.flashOverlay.classList.remove('active');
    void el.flashOverlay.offsetWidth;
    el.flashOverlay.classList.add('active');
  }

  function snapVideoFrame() {
    const video = el.webcamVideo;
    const vw = video.videoWidth || 960;
    const vh = video.videoHeight || 720;

    // Normalize to crisp 4:3 center crop
    const targetRatio = 4 / 3;
    let sx = 0, sy = 0, sw = vw, sh = vh;
    const currentRatio = vw / vh;

    if (currentRatio > targetRatio) {
      sw = vh * targetRatio;
      sx = (vw - sw) / 2;
    } else if (currentRatio < targetRatio) {
      sh = vw / targetRatio;
      sy = (vh - sh) / 2;
    }

    const off = document.createElement('canvas');
    off.width = 960;
    off.height = 720;
    const ctx = off.getContext('2d');

    ctx.save();
    if (state.mirrorCamera) {
      ctx.translate(off.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, off.width, off.height);
    ctx.restore();

    return off.toDataURL('image/png');
  }

  async function captureSinglePhoto() {
    if (!state.stream || state.isCountingDown) return;
    el.btnCapture.disabled = true;
    await runCountdown('Strike a Festive Pose!');
    const dataUrl = snapVideoFrame();
    state.singlePhotoSrc = dataUrl;

    el.capturedPreviewImg.src = dataUrl;
    el.capturedPreviewImg.classList.remove('hidden');
    el.webcamVideo.classList.add('hidden');
    el.btnCapture.classList.add('hidden');
    el.btnRetake.classList.remove('hidden');
    el.btnContinueEditor.classList.remove('hidden');
    showToast('Photo captured! Retake or continue to customize.');
  }

  async function captureStripSequence() {
    if (!state.stream || state.isCountingDown) return;
    el.btnStartStripSequence.disabled = true;

    for (let i = 0; i < state.stripCount; i++) {
      if (state.stripPhotos[i]) continue;
      await runCountdown(`Photo ${i + 1} of ${state.stripCount}`);
      state.stripPhotos[i] = snapVideoFrame();
      renderStripSlots();
      if (i < state.stripCount - 1) {
        await sleep(550);
      }
    }

    el.btnStartStripSequence.disabled = false;
    showToast('All strip photos captured! Click Customize Photo Strip.');
  }

  async function captureSingleStripSlot(slotIdx) {
    if (!state.stream || state.isCountingDown) return;
    await runCountdown(`Retaking Shot ${slotIdx + 1}`);
    state.stripPhotos[slotIdx] = snapVideoFrame();
    renderStripSlots();
    showToast(`Shot ${slotIdx + 1} updated!`);
  }

  function handleUploadedFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      showToast('Please select a valid image file.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      if (state.captureMode === 'strip') {
        const nextEmpty = state.stripPhotos.findIndex((p) => !p);
        const targetIdx = nextEmpty === -1 ? 0 : nextEmpty;
        state.stripPhotos[targetIdx] = dataUrl;
        renderStripSlots();
        showToast(`Loaded image into Strip Shot ${targetIdx + 1}`);
      } else {
        state.singlePhotoSrc = dataUrl;
        el.cameraStatePanel.classList.add('hidden');
        el.webcamVideo.classList.add('hidden');
        el.capturedPreviewImg.src = dataUrl;
        el.capturedPreviewImg.classList.remove('hidden');
        el.btnCapture.classList.add('hidden');
        el.btnRetake.classList.remove('hidden');
        el.btnContinueEditor.classList.remove('hidden');
        showToast('Photo loaded! Ready to customize.');
      }
    };
    reader.readAsDataURL(file);
  }

  async function openEditorWithCurrentPhotos(mode) {
    state.editorMode = mode;
    state.filterCache.clear();
    state.stickers = [];
    state.selectedStickerId = null;
    state.history = [];
    state.filterId = 'original';
    state.frameId = 'none';
    el.templateCaptionInput.value = state.captionText;

    if (mode === 'single') {
      const img = await loadImage(state.singlePhotoSrc);
      state.sourceImages = [img];
      el.editorModeBadge.textContent = 'Single Photo Editor';
    } else {
      const imgs = await Promise.all(state.stripPhotos.map((src) => loadImage(src)));
      state.sourceImages = imgs;
      el.editorModeBadge.textContent = `${state.stripCount}-Photo Strip Editor`;
    }

    el.navEditorBtn.disabled = false;
    syncEditorControlsUI();
    updateInspector();
    navigateTo('editor');
  }

  /* ==================== PHOTO EDITOR: CONTROLS & HISTORY ==================== */
  function pushHistory() {
    state.history.push(JSON.stringify({
      templateId: state.templateId,
      frameId: state.frameId,
      filterId: state.filterId,
      captionText: state.captionText,
      stickers: state.stickers
    }));
    if (state.history.length > 35) state.history.shift();
    el.btnUndo.disabled = state.history.length === 0;
  }

  function undoLastEdit() {
    if (state.history.length === 0) return;
    const prev = JSON.parse(state.history.pop());
    state.templateId = prev.templateId;
    state.frameId = prev.frameId;
    state.filterId = prev.filterId;
    state.captionText = prev.captionText;
    state.stickers = prev.stickers;
    state.selectedStickerId = null;

    el.templateCaptionInput.value = state.captionText;
    syncEditorControlsUI();
    updateInspector();
    renderEditorCanvas();
    el.btnUndo.disabled = state.history.length === 0;
    showToast('Undid last edit');
  }

  function resetAllEdits() {
    pushHistory();
    state.frameId = 'none';
    state.filterId = 'original';
    state.stickers = [];
    state.selectedStickerId = null;
    state.captionText = 'Merry Christmas 2026';
    el.templateCaptionInput.value = state.captionText;
    syncEditorControlsUI();
    updateInspector();
    renderEditorCanvas();
    showToast('Edits reset to original');
  }

  function populateEditorPalettes() {
    // Templates
    el.editorTemplatesList.innerHTML = TEMPLATES.map((tpl) => `
      <button type="button" class="option-card" data-tpl-id="${tpl.id}">
        <div class="option-preview-dot" style="background: ${tpl.previewBg}; border: 2px solid ${tpl.accent};">${tpl.icon}</div>
        <strong>${tpl.name}</strong>
        <span>${tpl.desc}</span>
      </button>
    `).join('');

    el.editorTemplatesList.querySelectorAll('[data-tpl-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pushHistory();
        setActiveTemplate(btn.dataset.tplId);
        syncEditorControlsUI();
        renderEditorCanvas();
      });
    });

    // Frames
    el.editorFramesList.innerHTML = FRAMES.map((fr) => `
      <button type="button" class="option-card" data-frame-id="${fr.id}">
        <div class="option-preview-dot" style="background: rgba(255,255,255,0.06); border: 1px solid rgba(245,215,127,0.3);">${fr.icon}</div>
        <strong>${fr.name}</strong>
        <span>${fr.desc}</span>
      </button>
    `).join('');

    el.editorFramesList.querySelectorAll('[data-frame-id]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        pushHistory();
        state.frameId = btn.dataset.frameId;
        const fr = getFrame(state.frameId);
        if (fr.src) await loadImage(fr.src).catch(() => {});
        syncEditorControlsUI();
        renderEditorCanvas();
      });
    });

    // Stickers
    el.stickersPalette.innerHTML = STICKERS.map((st) => `
      <button type="button" class="sticker-btn" data-sticker-id="${st.id}">
        <img src="${st.src}" alt="${st.name}" />
        <span>${st.name}</span>
      </button>
    `).join('');

    el.stickersPalette.querySelectorAll('[data-sticker-id]').forEach((btn) => {
      btn.addEventListener('click', () => addImageSticker(btn.dataset.stickerId));
    });

    // Filters
    el.filtersList.innerHTML = FILTERS.map((fl) => `
      <button type="button" class="option-card" data-filter-id="${fl.id}">
        <div class="option-preview-dot" style="background: ${fl.dot};"></div>
        <strong>${fl.name}</strong>
        <span>${fl.desc}</span>
      </button>
    `).join('');

    el.filtersList.querySelectorAll('[data-filter-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pushHistory();
        state.filterId = btn.dataset.filterId;
        syncEditorControlsUI();
        renderEditorCanvas();
      });
    });
  }

  function syncEditorControlsUI() {
    el.editorTemplatesList.querySelectorAll('[data-tpl-id]').forEach((b) => {
      b.classList.toggle('active', b.dataset.tplId === state.templateId);
    });
    el.editorFramesList.querySelectorAll('[data-frame-id]').forEach((b) => {
      b.classList.toggle('active', b.dataset.frameId === state.frameId);
    });
    el.filtersList.querySelectorAll('[data-filter-id]').forEach((b) => {
      b.classList.toggle('active', b.dataset.filterId === state.filterId);
    });
    el.btnUndo.disabled = state.history.length === 0;
  }

  async function addImageSticker(stickerId) {
    const def = STICKERS.find((s) => s.id === stickerId);
    if (!def) return;
    const img = await loadImage(def.src).catch(() => null);
    if (!img) {
      showToast('Could not load sticker asset.', 'error');
      return;
    }

    pushHistory();
    const dims = getCanvasDimensions();
    const baseSize = state.editorMode === 'strip' ? 160 : 210;
    const aspect = (img.naturalWidth || 200) / (img.naturalHeight || 200);
    const width = aspect >= 1 ? baseSize : baseSize * aspect;
    const height = aspect >= 1 ? baseSize / aspect : baseSize;

    const item = {
      id: uid(),
      type: 'image',
      src: def.src,
      label: def.name,
      x: dims.width / 2 + (Math.random() * 40 - 20),
      y: dims.height / 2 + (Math.random() * 40 - 20),
      width,
      height,
      scale: 1,
      rotation: 0
    };

    state.stickers.push(item);
    state.selectedStickerId = item.id;
    updateInspector();
    renderEditorCanvas();
  }

  function addCustomTextSticker() {
    const text = el.customTextInput.value.trim();
    if (!text) {
      showToast('Enter some festive text first!', 'error');
      return;
    }

    pushHistory();
    const dims = getCanvasDimensions();
    const fontSize = state.editorMode === 'strip' ? 42 : 54;
    const estWidth = Math.max(180, text.length * fontSize * 0.56);

    const item = {
      id: uid(),
      type: 'text',
      label: text,
      text,
      color: el.customTextColor.value,
      x: dims.width / 2,
      y: dims.height * 0.35,
      width: estWidth,
      height: fontSize * 1.35,
      scale: 1,
      rotation: 0
    };

    state.stickers.push(item);
    state.selectedStickerId = item.id;
    updateInspector();
    renderEditorCanvas();
  }

  function getSelectedSticker() {
    return state.stickers.find((s) => s.id === state.selectedStickerId) || null;
  }

  function updateInspector() {
    const item = getSelectedSticker();
    if (!item) {
      el.stickerInspector.classList.add('hidden');
      return;
    }
    el.stickerInspector.classList.remove('hidden');
    el.inspectorItemName.textContent = item.label;
    el.propScale.value = String(item.scale);
    el.propRotation.value = String(Math.round(item.rotation));
  }

  /* ==================== CANVAS RENDERING ENGINE ==================== */
  function getCanvasDimensions() {
    if (state.editorMode === 'strip') {
      const slotH = 380;
      const gap = 22;
      const topPad = 95;
      const bottomPad = 128;
      const count = state.sourceImages.length || state.stripCount;
      const totalH = topPad + count * slotH + (count - 1) * gap + bottomPad;
      return { width: 600, height: totalH, slotH, gap, topPad, bottomPad };
    }
    return { width: 1080, height: 920 };
  }

  function drawImageCover(ctx, img, dx, dy, dw, dh) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const targetRatio = dw / dh;
    const srcRatio = iw / ih;

    let sx = 0, sy = 0, sw = iw, sh = ih;
    if (srcRatio > targetRatio) {
      sw = ih * targetRatio;
      sx = (iw - sw) / 2;
    } else if (srcRatio < targetRatio) {
      sh = iw / targetRatio;
      sy = (ih - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  }

  function getFilteredPhotoCanvas(photoIdx, dw, dh) {
    const cacheKey = `${photoIdx}-${state.filterId}-${dw}x${dh}`;
    if (state.filterCache.has(cacheKey)) {
      return state.filterCache.get(cacheKey);
    }

    const img = state.sourceImages[photoIdx];
    const off = document.createElement('canvas');
    off.width = dw;
    off.height = dh;
    const ctx = off.getContext('2d');
    drawImageCover(ctx, img, 0, 0, dw, dh);

    if (state.filterId !== 'original') {
      const imgData = ctx.getImageData(0, 0, dw, dh);
      const data = imgData.data;

      for (let i = 0; i < data.length; i += 4) {
        let r = data[i];
        let g = data[i + 1];
        let b = data[i + 2];

        if (state.filterId === 'warm-christmas') {
          r = Math.min(255, r * 1.12 + 12);
          g = Math.min(255, g * 1.03 + 4);
          b = Math.max(0, b * 0.86);
        } else if (state.filterId === 'vintage') {
          const nr = r * 0.393 + g * 0.769 + b * 0.189;
          const ng = r * 0.349 + g * 0.686 + b * 0.168;
          const nb = r * 0.272 + g * 0.534 + b * 0.131;
          r = Math.min(255, nr * 0.85 + r * 0.15 + 10);
          g = Math.min(255, ng * 0.85 + g * 0.15 + 6);
          b = Math.min(255, nb * 0.85 + b * 0.15);
        } else if (state.filterId === 'snow-effect') {
          r = Math.min(255, r * 0.92 + 12);
          g = Math.min(255, g * 0.98 + 16);
          b = Math.min(255, b * 1.12 + 22);
        } else if (state.filterId === 'bw') {
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const contrast = Math.max(0, Math.min(255, (lum - 128) * 1.14 + 128));
          r = g = b = contrast;
        } else if (state.filterId === 'festive-glow') {
          r = Math.min(255, (r - 128) * 1.08 + 142);
          g = Math.min(255, (g - 128) * 1.06 + 136);
          b = Math.min(255, (b - 128) * 1.02 + 124);
        }

        data[i] = r;
        data[i + 1] = g;
        data[i + 2] = b;
      }
      ctx.putImageData(imgData, 0, 0);

      // Additional filter overlays baked directly into exported photo
      if (state.filterId === 'warm-christmas' || state.filterId === 'vintage' || state.filterId === 'bw') {
        const vig = ctx.createRadialGradient(dw / 2, dh / 2, dw * 0.28, dw / 2, dh / 2, dw * 0.72);
        vig.addColorStop(0, 'rgba(0,0,0,0)');
        vig.addColorStop(1, state.filterId === 'warm-christmas' ? 'rgba(65,12,18,0.34)' : 'rgba(15,10,8,0.42)');
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, dw, dh);
      }

      if (state.filterId === 'snow-effect') {
        // Deterministic crisp falling snowflakes overlay
        let seed = (photoIdx + 1) * 9173;
        const rand = () => {
          seed = (seed * 16807) % 2147483647;
          return (seed - 1) / 2147483646;
        };
        for (let s = 0; s < 72; s++) {
          const sx = rand() * dw;
          const sy = rand() * dh;
          const sr = 1.6 + rand() * 4.2;
          ctx.beginPath();
          ctx.arc(sx, sy, sr, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${0.42 + rand() * 0.5})`;
          ctx.fill();
        }
        const frost = ctx.createRadialGradient(dw / 2, dh / 2, dw * 0.34, dw / 2, dh / 2, dw * 0.74);
        frost.addColorStop(0, 'rgba(220, 245, 255, 0)');
        frost.addColorStop(1, 'rgba(225, 246, 255, 0.32)');
        ctx.fillStyle = frost;
        ctx.fillRect(0, 0, dw, dh);
      }

      if (state.filterId === 'festive-glow') {
        const glow = ctx.createRadialGradient(dw * 0.5, dh * 0.4, 20, dw * 0.5, dh * 0.4, dw * 0.65);
        glow.addColorStop(0, 'rgba(255, 232, 168, 0.22)');
        glow.addColorStop(1, 'rgba(196, 30, 58, 0.14)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, dw, dh);

        let seed = (photoIdx + 3) * 4391;
        const rand = () => {
          seed = (seed * 16807) % 2147483647;
          return (seed - 1) / 2147483646;
        };
        for (let k = 0; k < 22; k++) {
          const bx = rand() * dw;
          const by = rand() * dh;
          const br = 8 + rand() * 22;
          ctx.beginPath();
          ctx.arc(bx, by, br, 0, Math.PI * 2);
          ctx.fillStyle = k % 2 === 0 ? 'rgba(245, 215, 127, 0.16)' : 'rgba(255, 255, 255, 0.14)';
          ctx.fill();
        }
      }
    }

    state.filterCache.set(cacheKey, off);
    return off;
  }

  function drawTemplateBackdrop(ctx, dims, tpl) {
    const grad = ctx.createLinearGradient(0, 0, 0, dims.height);
    grad.addColorStop(0, tpl.matTop);
    grad.addColorStop(1, tpl.matBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, dims.width, dims.height);

    // Santa's Workshop peppermint outer stripe accent
    if (tpl.id === 'santas-workshop') {
      ctx.save();
      ctx.strokeStyle = '#c41e3a';
      ctx.lineWidth = 14;
      ctx.setLineDash([22, 22]);
      ctx.strokeRect(10, 10, dims.width - 20, dims.height - 20);
      ctx.strokeStyle = '#faf4e8';
      ctx.lineDashOffset = 22;
      ctx.strokeRect(10, 10, dims.width - 20, dims.height - 20);
      ctx.restore();
    } else {
      ctx.strokeStyle = tpl.borderOuter;
      ctx.lineWidth = 4;
      ctx.strokeRect(16, 16, dims.width - 32, dims.height - 32);
    }

    ctx.strokeStyle = tpl.borderInner;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(26, 26, dims.width - 52, dims.height - 52);

    // Subtle decorative snowfall dots in Winter Wonderland / Minimal Snowfall
    if (tpl.id === 'winter-wonderland' || tpl.id === 'minimal-snowfall') {
      ctx.save();
      ctx.fillStyle = tpl.id === 'minimal-snowfall' ? 'rgba(212, 175, 55, 0.28)' : 'rgba(223, 243, 255, 0.25)';
      for (let i = 0; i < 34; i++) {
        const px = ((i * 197) % (dims.width - 60)) + 30;
        const py = ((i * 263) % (dims.height - 60)) + 30;
        ctx.beginPath();
        ctx.arc(px, py, (i % 3) + 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawTemplateTypography(ctx, dims, tpl) {
    const caption = (state.captionText || 'Merry Christmas 2026').trim();

    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = tpl.textColor;

    if (state.editorMode === 'strip') {
      // Top studio emblem
      ctx.font = '700 16px "Cinzel", Georgia, serif';
      ctx.fillText(tpl.badge, dims.width / 2, 62);

      // Bottom customizable caption
      ctx.font = 'italic 700 34px "Playfair Display", Georgia, serif';
      ctx.fillText(caption, dims.width / 2, dims.height - 58);

      ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
      ctx.globalAlpha = 0.78;
      ctx.fillText('CHRISTMAS MAGIC PHOTO BOOTH', dims.width / 2, dims.height - 32);
    } else {
      ctx.font = 'italic 700 38px "Playfair Display", Georgia, serif';
      ctx.fillText(caption, dims.width / 2, dims.height - 62);

      ctx.font = '700 14px "Cinzel", Georgia, serif';
      ctx.globalAlpha = 0.8;
      ctx.fillText(tpl.badge, dims.width / 2, dims.height - 32);
    }
    ctx.restore();
  }

  function drawCanvas({ showSelection = true } = {}) {
    if (state.sourceImages.length === 0) return;

    const canvas = el.editorCanvas;
    const dims = getCanvasDimensions();
    if (canvas.width !== dims.width || canvas.height !== dims.height) {
      canvas.width = dims.width;
      canvas.height = dims.height;
    }

    const ctx = canvas.getContext('2d');
    const tpl = getTemplate(state.templateId);
    const frame = getFrame(state.frameId);
    const frameImg = frame.src ? state.imageCache.get(frame.src) : null;

    // 1. Template Backdrop
    drawTemplateBackdrop(ctx, dims, tpl);

    // 2. Photo Slots + Optional Frame Overlay
    if (state.editorMode === 'strip') {
      const slotW = 508;
      const slotX = (dims.width - slotW) / 2;

      state.sourceImages.forEach((_, idx) => {
        const slotY = dims.topPad + idx * (dims.slotH + dims.gap);
        const filtered = getFilteredPhotoCanvas(idx, slotW, dims.slotH);

        ctx.save();
        ctx.fillStyle = tpl.borderOuter;
        ctx.fillRect(slotX - 4, slotY - 4, slotW + 8, dims.slotH + 8);
        ctx.drawImage(filtered, slotX, slotY, slotW, dims.slotH);
        if (frameImg) {
          ctx.drawImage(frameImg, slotX, slotY, slotW, dims.slotH);
        }
        ctx.restore();
      });
    } else {
      const photoW = 960;
      const photoH = 720;
      const photoX = (dims.width - photoW) / 2;
      const photoY = 58;

      const filtered = getFilteredPhotoCanvas(0, photoW, photoH);
      ctx.save();
      ctx.fillStyle = tpl.borderOuter;
      ctx.fillRect(photoX - 5, photoY - 5, photoW + 10, photoH + 10);
      ctx.drawImage(filtered, photoX, photoY, photoW, photoH);
      if (frameImg) {
        ctx.drawImage(frameImg, photoX, photoY, photoW, photoH);
      }
      ctx.restore();
    }

    // 3. Template Typography & Captions
    drawTemplateTypography(ctx, dims, tpl);

    // 4. Stickers & Custom Text
    for (const item of state.stickers) {
      ctx.save();
      ctx.translate(item.x, item.y);
      ctx.rotate((item.rotation * Math.PI) / 180);
      ctx.scale(item.scale, item.scale);

      if (item.type === 'image') {
        const img = state.imageCache.get(item.src);
        if (img) {
          ctx.drawImage(img, -item.width / 2, -item.height / 2, item.width, item.height);
        }
      } else if (item.type === 'text') {
        const fontSize = state.editorMode === 'strip' ? 42 : 54;
        ctx.font = `italic 700 ${fontSize}px "Playfair Display", Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 3;
        ctx.fillStyle = item.color || '#f5d77f';
        ctx.fillText(item.text, 0, 0);
        const measured = ctx.measureText(item.text);
        item.width = Math.max(100, measured.width + 24);
        item.height = fontSize * 1.3;
      }

      // Selection Handles (editor preview only)
      if (showSelection && item.id === state.selectedStickerId) {
        const hw = item.width / 2;
        const hh = item.height / 2;
        const invScale = 1 / item.scale;

        ctx.shadowColor = 'transparent';
        ctx.strokeStyle = '#f5d77f';
        ctx.lineWidth = 2.5 * invScale;
        ctx.setLineDash([6 * invScale, 4 * invScale]);
        ctx.strokeRect(-hw - 6 * invScale, -hh - 6 * invScale, item.width + 12 * invScale, item.height + 12 * invScale);
        ctx.setLineDash([]);

        // Rotation handle stem
        const rotY = -hh - 32 * invScale;
        ctx.beginPath();
        ctx.moveTo(0, -hh - 6 * invScale);
        ctx.lineTo(0, rotY);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, rotY, 9 * invScale, 0, Math.PI * 2);
        ctx.fillStyle = '#f5d77f';
        ctx.fill();
        ctx.strokeStyle = '#29070d';
        ctx.lineWidth = 2 * invScale;
        ctx.stroke();

        // Bottom-right resize handle
        ctx.beginPath();
        ctx.arc(hw + 6 * invScale, hh + 6 * invScale, 9 * invScale, 0, Math.PI * 2);
        ctx.fillStyle = '#c41e3a';
        ctx.fill();
        ctx.strokeStyle = '#f5d77f';
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  function renderEditorCanvas() {
    drawCanvas({ showSelection: true });
  }

  /* ==================== CANVAS POINTER INTERACTION ==================== */
  const dragState = {
    active: false,
    mode: null, // 'move' | 'resize' | 'rotate'
    sticker: null,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
    origScale: 1,
    origDist: 1,
    changed: false
  };

  function getCanvasCoords(evt) {
    const rect = el.editorCanvas.getBoundingClientRect();
    const scaleX = el.editorCanvas.width / rect.width;
    const scaleY = el.editorCanvas.height / rect.height;
    return {
      x: (evt.clientX - rect.left) * scaleX,
      y: (evt.clientY - rect.top) * scaleY
    };
  }

  function toStickerLocal(sticker, px, py) {
    const dx = px - sticker.x;
    const dy = py - sticker.y;
    const rad = (-sticker.rotation * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    return {
      lx: (dx * cos - dy * sin) / sticker.scale,
      ly: (dx * sin + dy * cos) / sticker.scale
    };
  }

  function hitTestStickers(px, py) {
    const selected = getSelectedSticker();
    if (selected) {
      const { lx, ly } = toStickerLocal(selected, px, py);
      const hw = selected.width / 2;
      const hh = selected.height / 2;
      const inv = 1 / selected.scale;
      const handleRadius = 18 * inv;

      // Rotate handle
      const rotY = -hh - 32 * inv;
      if (Math.hypot(lx, ly - rotY) <= handleRadius) {
        return { sticker: selected, mode: 'rotate' };
      }

      // Resize handle
      const rx = hw + 6 * inv;
      const ry = hh + 6 * inv;
      if (Math.hypot(lx - rx, ly - ry) <= handleRadius) {
        return { sticker: selected, mode: 'resize' };
      }
    }

    for (let i = state.stickers.length - 1; i >= 0; i--) {
      const st = state.stickers[i];
      const { lx, ly } = toStickerLocal(st, px, py);
      const pad = 10 / st.scale;
      if (Math.abs(lx) <= st.width / 2 + pad && Math.abs(ly) <= st.height / 2 + pad) {
        return { sticker: st, mode: 'move' };
      }
    }
    return null;
  }

  function setupCanvasPointerEvents() {
    el.editorCanvas.addEventListener('pointerdown', (e) => {
      const pt = getCanvasCoords(e);
      const hit = hitTestStickers(pt.x, pt.y);

      if (!hit) {
        if (state.selectedStickerId !== null) {
          state.selectedStickerId = null;
          updateInspector();
          renderEditorCanvas();
        }
        return;
      }

      el.editorCanvas.setPointerCapture(e.pointerId);
      state.selectedStickerId = hit.sticker.id;
      updateInspector();
      renderEditorCanvas();

      pushHistory();
      dragState.active = true;
      dragState.mode = hit.mode;
      dragState.sticker = hit.sticker;
      dragState.startX = pt.x;
      dragState.startY = pt.y;
      dragState.origX = hit.sticker.x;
      dragState.origY = hit.sticker.y;
      dragState.origScale = hit.sticker.scale;
      dragState.origDist = Math.max(10, Math.hypot(pt.x - hit.sticker.x, pt.y - hit.sticker.y));
      dragState.changed = false;
    });

    el.editorCanvas.addEventListener('pointermove', (e) => {
      if (!dragState.active || !dragState.sticker) return;
      const pt = getCanvasCoords(e);
      const st = dragState.sticker;
      dragState.changed = true;

      if (dragState.mode === 'move') {
        st.x = dragState.origX + (pt.x - dragState.startX);
        st.y = dragState.origY + (pt.y - dragState.startY);
      } else if (dragState.mode === 'resize') {
        const dist = Math.hypot(pt.x - st.x, pt.y - st.y);
        st.scale = Math.max(0.25, Math.min(2.5, dragState.origScale * (dist / dragState.origDist)));
      } else if (dragState.mode === 'rotate') {
        const angle = (Math.atan2(pt.y - st.y, pt.x - st.x) * 180) / Math.PI + 90;
        st.rotation = Math.round(((angle + 540) % 360) - 180);
      }

      updateInspector();
      renderEditorCanvas();
    });

    const endDrag = () => {
      if (!dragState.active) return;
      if (!dragState.changed && state.history.length > 0) {
        state.history.pop();
        el.btnUndo.disabled = state.history.length === 0;
      }
      dragState.active = false;
      dragState.sticker = null;
    };

    el.editorCanvas.addEventListener('pointerup', endDrag);
    el.editorCanvas.addEventListener('pointercancel', endDrag);
  }

  /* ==================== FINAL EXPORT, SHARE & GALLERY ==================== */
  function finishAndExport() {
    drawCanvas({ showSelection: false });
    state.finalDataUrl = el.editorCanvas.toDataURL('image/png');
    drawCanvas({ showSelection: true });

    el.finalPreviewImg.src = state.finalDataUrl;
    navigateTo('final');
    showToast('Masterpiece exported and ready!');
  }

  function downloadDataUrl(dataUrl, prefix = 'christmas-magic') {
    const a = document.createElement('a');
    a.href = dataUrl;
    const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
    a.download = `${prefix}-${stamp}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('PNG downloaded!');
  }

  async function shareDataUrl(dataUrl) {
    try {
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const file = new File([blob], 'christmas-magic-photo.png', { type: 'image/png' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'Christmas Magic Photo Booth',
          text: 'Check out my festive Christmas Magic creation!',
          files: [file]
        });
        showToast('Shared successfully!');
        return;
      }

      if (navigator.share) {
        await navigator.share({
          title: 'Christmas Magic Photo Booth',
          text: 'Check out my festive Christmas Magic creation!'
        });
        showToast('Shared! Download the PNG to attach the image.');
        return;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }

    // Fallback when Web Share API is unavailable on desktop browsers
    downloadDataUrl(dataUrl, 'christmas-magic-share');
    showToast('Web Share not supported here — PNG downloaded so you can share anywhere!');
  }

  function readGallery() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeGallery(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    updateGalleryBadge(items.length);
  }

  function updateGalleryBadge(count = readGallery().length) {
    el.galleryBadge.textContent = String(count);
  }

  function createThumbnailDataUrl(dataUrl) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 720;
        const ratio = Math.min(1, maxSide / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * ratio);
        c.height = Math.round(img.height * ratio);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/jpeg', 0.9));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    });
  }

  async function saveFinalToGallery() {
    if (!state.finalDataUrl) return;
    const items = readGallery();
    const tpl = getTemplate(state.templateId);

    const entry = {
      id: uid(),
      dataUrl: state.finalDataUrl,
      mode: state.editorMode,
      templateName: tpl.name,
      caption: state.captionText || 'Merry Christmas 2026',
      createdAt: new Date().toISOString()
    };

    try {
      items.unshift(entry);
      writeGallery(items);
      showToast('Saved to My Gallery!');
    } catch {
      // Handle localStorage quota gracefully with compressed JPEG fallback
      try {
        entry.dataUrl = await createThumbnailDataUrl(state.finalDataUrl);
        writeGallery(items);
        showToast('Saved to My Gallery (optimized for storage)!');
      } catch {
        showToast('Browser gallery storage is full. Please delete older photos.', 'error');
      }
    }
  }

  function renderGallery() {
    const items = readGallery();
    updateGalleryBadge(items.length);

    if (items.length === 0) {
      el.galleryGrid.innerHTML = '';
      el.galleryEmpty.classList.remove('hidden');
      el.btnGalleryClear.classList.add('hidden');
      el.gallerySubtitle.textContent = 'Your saved creations will appear here.';
      return;
    }

    el.galleryEmpty.classList.add('hidden');
    el.btnGalleryClear.classList.remove('hidden');
    el.gallerySubtitle.textContent = `${items.length} festive ${items.length === 1 ? 'creation' : 'creations'} saved locally.`;

    el.galleryGrid.innerHTML = items.map((item) => {
      const dateStr = new Date(item.createdAt).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
      return `
        <article class="gallery-item" data-item-id="${item.id}">
          <button type="button" class="gallery-thumb-btn" data-open-item="${item.id}" aria-label="Preview ${item.templateName}">
            <img src="${item.dataUrl}" alt="${item.caption}" loading="lazy" />
          </button>
          <div class="gallery-item-foot">
            <div class="gallery-item-meta">
              <strong>${item.mode === 'strip' ? '🎞 Photo Strip' : '📸 Portrait'}</strong>
              <span>${item.templateName} · ${dateStr}</span>
            </div>
            <div class="gallery-item-btns">
              <button type="button" class="btn btn-outline btn-xs" data-dl-item="${item.id}" title="Download">⬇</button>
              <button type="button" class="btn btn-ruby btn-xs" data-del-item="${item.id}" title="Delete">🗑</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    el.galleryGrid.querySelectorAll('[data-open-item]').forEach((btn) => {
      btn.addEventListener('click', () => openGalleryModal(btn.dataset.openItem));
    });
    el.galleryGrid.querySelectorAll('[data-dl-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = readGallery().find((i) => i.id === btn.dataset.dlItem);
        if (found) downloadDataUrl(found.dataUrl);
      });
    });
    el.galleryGrid.querySelectorAll('[data-del-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openConfirmModal('Delete Photo?', 'Remove this creation from your local gallery?', () => {
          deleteGalleryItem(btn.dataset.delItem);
        });
      });
    });
  }

  function deleteGalleryItem(id) {
    const filtered = readGallery().filter((i) => i.id !== id);
    writeGallery(filtered);
    if (state.activeModalItemId === id) {
      closeModal('gallery-modal');
    }
    renderGallery();
    showToast('Photo deleted from gallery.');
  }

  function openGalleryModal(id) {
    const item = readGallery().find((i) => i.id === id);
    if (!item) return;
    state.activeModalItemId = id;
    el.modalPhotoTitle.textContent = item.caption || 'Christmas Keepsake';
    el.modalPhotoMeta.textContent = `${item.templateName} · ${new Date(item.createdAt).toLocaleString()}`;
    el.modalPreviewImg.src = item.dataUrl;
    el.galleryModal.classList.remove('hidden');
  }

  function closeModal(modalId) {
    document.getElementById(modalId)?.classList.add('hidden');
  }

  let confirmCallback = null;
  function openConfirmModal(title, message, onConfirm) {
    el.confirmTitle.textContent = title;
    el.confirmMessage.textContent = message;
    confirmCallback = onConfirm;
    el.confirmModal.classList.remove('hidden');
  }

  /* ==================== EVENT BINDINGS ==================== */
  function bindEvents() {
    // Top navigation
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.nav));
    });

    // Snow & music controls
    el.btnToggleSnow.addEventListener('click', () => {
      state.snowEnabled = !state.snowEnabled;
      el.btnToggleSnow.classList.toggle('active', state.snowEnabled);
      el.btnToggleSnow.setAttribute('aria-pressed', String(state.snowEnabled));
    });
    el.btnToggleMusic.addEventListener('click', toggleMusic);

    // Home CTAs
    el.btnStartBooth.addEventListener('click', () => navigateTo('studio'));
    el.btnViewGallery.addEventListener('click', () => navigateTo('gallery'));
    el.quickSingleMode.addEventListener('click', () => {
      setCaptureMode('single');
      navigateTo('studio');
    });
    el.quickStripMode.addEventListener('click', () => {
      setCaptureMode('strip');
      navigateTo('studio');
    });

    // Studio Mode & Controls
    el.captureModeBtns.forEach((btn) => {
      btn.addEventListener('click', () => setCaptureMode(btn.dataset.captureMode));
    });
    el.stripCountBtns.forEach((btn) => {
      btn.addEventListener('click', () => setStripCount(Number(btn.dataset.stripCount)));
    });
    el.btnEnableCamera.addEventListener('click', () => startCamera(el.cameraSelect.value));
    el.cameraSelect.addEventListener('change', () => startCamera(el.cameraSelect.value));
    el.btnSwitchCamera.addEventListener('click', () => {
      if (state.cameras.length < 2) {
        showToast('Only one camera detected on this device.');
        return;
      }
      const idx = state.cameras.findIndex((c) => c.deviceId === state.activeDeviceId);
      const next = state.cameras[(idx + 1) % state.cameras.length];
      startCamera(next.deviceId);
    });
    el.btnToggleMirror.addEventListener('click', () => {
      state.mirrorCamera = !state.mirrorCamera;
      el.webcamVideo.classList.toggle('mirrored', state.mirrorCamera);
      el.btnToggleMirror.classList.toggle('active', state.mirrorCamera);
      el.btnToggleMirror.setAttribute('aria-pressed', String(state.mirrorCamera));
      el.btnToggleMirror.textContent = `🪞 Mirror: ${state.mirrorCamera ? 'On' : 'Off'}`;
    });
    el.studioTemplateSelect.addEventListener('change', (e) => setActiveTemplate(e.target.value));

    el.btnCapture.addEventListener('click', captureSinglePhoto);
    el.btnRetake.addEventListener('click', resetSinglePreview);
    el.btnContinueEditor.addEventListener('click', () => openEditorWithCurrentPhotos('single'));

    el.btnStartStripSequence.addEventListener('click', captureStripSequence);
    el.btnClearStrip.addEventListener('click', resetStripSlots);
    el.btnBuildStrip.addEventListener('click', () => openEditorWithCurrentPhotos('strip'));

    el.uploadPhotoInput.addEventListener('change', (e) => {
      if (e.target.files?.[0]) handleUploadedFile(e.target.files[0]);
      e.target.value = '';
    });
    el.uploadPhotoInputSecondary.addEventListener('change', (e) => {
      if (e.target.files?.[0]) handleUploadedFile(e.target.files[0]);
      e.target.value = '';
    });

    // Editor Tabs & Actions
    el.editorTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.editorTab;
        el.editorTabs.forEach((t) => t.classList.toggle('active', t === tab));
        el.editorTabPanels.forEach((p) => p.classList.toggle('active', p.id === `tab-${target}`));
      });
    });

    el.templateCaptionInput.addEventListener('input', (e) => {
      state.captionText = e.target.value;
      renderEditorCanvas();
    });
    el.btnAddCustomText.addEventListener('click', addCustomTextSticker);
    el.btnUndo.addEventListener('click', undoLastEdit);
    el.btnResetEdits.addEventListener('click', resetAllEdits);
    el.btnEditorRetake.addEventListener('click', () => {
      if (state.editorMode === 'single') resetSinglePreview();
      navigateTo('studio');
    });
    el.btnFinishPhoto.addEventListener('click', finishAndExport);

    // Inspector sliders & actions
    el.propScale.addEventListener('input', (e) => {
      const st = getSelectedSticker();
      if (!st) return;
      st.scale = Number(e.target.value);
      renderEditorCanvas();
    });
    el.propRotation.addEventListener('input', (e) => {
      const st = getSelectedSticker();
      if (!st) return;
      st.rotation = Number(e.target.value);
      renderEditorCanvas();
    });
    el.btnPropFront.addEventListener('click', () => {
      const idx = state.stickers.findIndex((s) => s.id === state.selectedStickerId);
      if (idx === -1) return;
      pushHistory();
      const [item] = state.stickers.splice(idx, 1);
      state.stickers.push(item);
      renderEditorCanvas();
    });
    el.btnPropDuplicate.addEventListener('click', () => {
      const st = getSelectedSticker();
      if (!st) return;
      pushHistory();
      const copy = { ...st, id: uid(), x: st.x + 28, y: st.y + 28 };
      state.stickers.push(copy);
      state.selectedStickerId = copy.id;
      updateInspector();
      renderEditorCanvas();
    });
    el.btnPropDelete.addEventListener('click', () => {
      const idx = state.stickers.findIndex((s) => s.id === state.selectedStickerId);
      if (idx === -1) return;
      pushHistory();
      state.stickers.splice(idx, 1);
      state.selectedStickerId = null;
      updateInspector();
      renderEditorCanvas();
    });

    // Final View actions
    el.btnDownloadPng.addEventListener('click', () => {
      if (state.finalDataUrl) downloadDataUrl(state.finalDataUrl);
    });
    el.btnSaveGallery.addEventListener('click', saveFinalToGallery);
    el.btnSharePhoto.addEventListener('click', () => {
      if (state.finalDataUrl) shareDataUrl(state.finalDataUrl);
    });
    el.btnEditAgain.addEventListener('click', () => navigateTo('editor'));
    el.btnRetakeFinal.addEventListener('click', () => {
      if (state.editorMode === 'single') resetSinglePreview();
      else resetStripSlots();
      navigateTo('studio');
    });
    el.btnGotoGalleryFinal.addEventListener('click', () => navigateTo('gallery'));

    // Gallery Actions & Modals
    el.btnGalleryNew.addEventListener('click', () => navigateTo('studio'));
    el.btnEmptyStart.addEventListener('click', () => navigateTo('studio'));
    el.btnGalleryClear.addEventListener('click', () => {
      openConfirmModal('Clear Entire Gallery?', 'This will permanently delete all saved photos from this browser.', () => {
        writeGallery([]);
        renderGallery();
        showToast('Gallery cleared.');
      });
    });

    document.querySelectorAll('[data-close-modal]').forEach((node) => {
      node.addEventListener('click', () => closeModal(node.dataset.closeModal));
    });
    el.modalBtnDownload.addEventListener('click', () => {
      const item = readGallery().find((i) => i.id === state.activeModalItemId);
      if (item) downloadDataUrl(item.dataUrl);
    });
    el.modalBtnShare.addEventListener('click', () => {
      const item = readGallery().find((i) => i.id === state.activeModalItemId);
      if (item) shareDataUrl(item.dataUrl);
    });
    el.modalBtnDelete.addEventListener('click', () => {
      const id = state.activeModalItemId;
      if (!id) return;
      openConfirmModal('Delete Photo?', 'Remove this creation from your local gallery?', () => deleteGalleryItem(id));
    });

    el.confirmCancel.addEventListener('click', () => closeModal('confirm-modal'));
    el.confirmOk.addEventListener('click', () => {
      closeModal('confirm-modal');
      if (typeof confirmCallback === 'function') confirmCallback();
      confirmCallback = null;
    });

    setupCanvasPointerEvents();
  }

  /* ==================== BOOTSTRAP ==================== */
  function init() {
    initChristmasLights();
    initSnowfall();
    renderHomeTemplates();
    populateEditorPalettes();
    syncEditorControlsUI();
    updateGalleryBadge();
    bindEvents();

    // Preload sticker & frame SVGs quietly
    [...STICKERS, ...FRAMES].forEach((asset) => {
      if (asset.src) loadImage(asset.src).catch(() => {});
    });

    setTimeout(() => {
      el.loadingScreen.classList.add('fade-out');
    }, 620);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
