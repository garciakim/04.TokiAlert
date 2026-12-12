// Configuration Settings
    let state = {
      // Speech Bubble Settings
      bubblePreset: 'record',
      bubbleFill: '#FF7272',
      bubbleStrokeStyle: 'solid',
      bubbleStrokeColor: '#4E1E00',
      bubbleStrokeWidth: 8,
      bubbleScale: 1.0,
      tailWidth: 40,
      tailHeight: 50,

      // Icon Settings
      iconPreset: 'heart',
      iconFill: '#FFFFFF',
      highlightStyle: 'match', // match, white, accent, none
      highlightWidth: 4,
      iconTilt: -10,
      iconScale: 1.0,
      iconXOffset: 0,
      iconYOffset: -10,
      customEmoji: '🐱',

      // Bubble Animations
      bubbleAnimType: 'bounce',
      bubbleAnimDuration: 1.8,
      bubbleAnimIntensity: 1.0,

      // Icon Animations
      iconAnimType: 'heartbeat',
      iconAnimDuration: 1.2,
      iconAnimIntensity: 1.0,

      // Label Text Settings
      showLabel: true,
      labelText: 'NEW FOLLOWER!',
      labelFont: "'Fredoka', sans-serif",
      labelTextColor: '#FFFFFF',
      labelStrokeColor: '#4E1E00',
      labelTextSize: 24,
      labelXOffset: 0,
      labelYOffset: 0,
      labelTextAnim: 'float',

      // Rendering details
      playbackSpeed: 1.0,
      isPaused: false
    };

    // Internal timing variables
    let animTime = 0; // Current time in seconds
    let lastFrameTimestamp = null;
    let animationFrameId = null;

    // SVG paths and drawings
    const bubblePaths = {
      record: "M 200,40 C 290,40 350,85 350,150 C 350,215 290,260 230,260 L 200,340 L 170,260 C 110,260 50,215 50,150 C 50,85 110,40 200,40 Z",
      perfect: "M 80,45 C 80,45 110,40 200,40 C 290,40 320,45 320,45 C 340,55 350,85 350,155 C 350,225 340,255 320,265 C 300,275 230,275 230,275 L 200,335 L 170,275 C 170,275 100,275 80,265 C 60,255 50,225 50,155 C 50,85 60,55 80,45 Z",
      cloud: "M 130,70 C 110,65 80,85 80,120 C 60,130 50,165 70,190 C 60,210 70,240 100,250 C 110,260 140,270 170,260 L 200,330 L 230,260 C 260,270 290,260 300,250 C 330,240 340,210 330,190 C 350,165 340,130 320,120 C 320,85 290,65 270,70 C 250,55 210,55 200,65 C 190,55 150,55 130,70 Z",
      pixel: "M 80,40 L 320,40 L 320,60 L 340,60 L 340,240 L 320,240 L 320,260 L 240,260 L 240,280 L 220,280 L 220,320 L 180,320 L 180,280 L 160,280 L 160,260 L 80,260 L 80,240 L 60,240 L 60,60 L 80,60 Z"
    };

    // DOM Elements Cache
    const elBubblePath = document.getElementById('svg-bubble-path');
    const elIconGroup = document.getElementById('svg-icon-group');
    const elIconMain = document.getElementById('svg-icon-main');
    const elHighlightLine = document.getElementById('svg-icon-highlight-line');
    const elHighlightDot = document.getElementById('svg-icon-highlight-dot');
    const elBlush = document.getElementById('svg-icon-blush');
    const elAlertWrapper = document.getElementById('alert-wrapper');
    const elSpeechBubble = document.getElementById('alert-speech-bubble');
    const elLabelBox = document.getElementById('alert-label-box');
    const elLabelElem = document.getElementById('alert-label-elem');
    const elTimelineFill = document.getElementById('timeline-fill-indicator');
    const elTimelineLabel = document.getElementById('timeline-time-label');

    // Sidebar tab manager
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        
        btn.classList.add('active');
        const targetTab = btn.getAttribute('data-tab');
        document.getElementById(`panel-${targetTab}`).classList.add('active');
      });
    });

    // Initialize application values
    window.addEventListener('DOMContentLoaded', () => {
      syncUIWithState();
      resizeCanvasViewport();
      startAnimationLoop();
    });

    // Sync form elements to matches initial state
    function syncUIWithState() {
      document.getElementById('color-bubble-fill').value = state.bubbleFill;
      document.getElementById('hex-bubble-fill').innerText = state.bubbleFill.toUpperCase();
      document.getElementById('select-bubble-outline').value = state.bubbleStrokeStyle;
      document.getElementById('input-bubble-stroke-width').value = state.bubbleStrokeWidth;
      document.getElementById('val-bubble-stroke-width').innerText = state.bubbleStrokeWidth;
      document.getElementById('color-bubble-stroke').value = state.bubbleStrokeColor;
      document.getElementById('hex-bubble-stroke').innerText = state.bubbleStrokeColor.toUpperCase();
      document.getElementById('input-bubble-scale').value = state.bubbleScale;
      document.getElementById('val-bubble-scale').innerText = state.bubbleScale.toFixed(2);
      document.getElementById('input-tail-width').value = state.tailWidth;
      document.getElementById('val-tail-width').innerText = state.tailWidth;
      document.getElementById('input-tail-height').value = state.tailHeight;
      document.getElementById('val-tail-height').innerText = state.tailHeight;

      document.getElementById('color-icon-fill').value = state.iconFill;
      document.getElementById('hex-icon-fill').innerText = state.iconFill.toUpperCase();
      document.getElementById('select-highlight-option').value = state.highlightStyle;
      document.getElementById('input-highlight-width').value = state.highlightWidth;
      document.getElementById('val-highlight-width').innerText = state.highlightWidth;
      document.getElementById('input-icon-tilt').value = state.iconTilt;
      document.getElementById('val-icon-tilt').innerText = state.iconTilt;
      document.getElementById('input-icon-scale').value = state.iconScale;
      document.getElementById('val-icon-scale').innerText = state.iconScale.toFixed(2);
      document.getElementById('input-icon-x-offset').value = state.iconXOffset;
      document.getElementById('val-icon-x-offset').innerText = state.iconXOffset;
      document.getElementById('input-icon-y-offset').value = state.iconYOffset;
      document.getElementById('val-icon-y-offset').innerText = state.iconYOffset;
      document.getElementById('input-custom-emoji').value = state.customEmoji;

      document.getElementById('select-bubble-anim').value = state.bubbleAnimType;
      document.getElementById('input-bubble-anim-duration').value = state.bubbleAnimDuration;
      document.getElementById('val-bubble-anim-duration').innerText = state.bubbleAnimDuration.toFixed(1);
      document.getElementById('input-bubble-anim-intensity').value = state.bubbleAnimIntensity;
      document.getElementById('val-bubble-anim-intensity').innerText = state.bubbleAnimIntensity.toFixed(1);

      document.getElementById('select-icon-anim').value = state.iconAnimType;
      document.getElementById('input-icon-anim-duration').value = state.iconAnimDuration;
      document.getElementById('val-icon-anim-duration').innerText = state.iconAnimDuration.toFixed(1);
      document.getElementById('input-icon-anim-intensity').value = state.iconAnimIntensity;
      document.getElementById('val-icon-anim-intensity').innerText = state.iconAnimIntensity.toFixed(1);

      document.getElementById('checkbox-show-label').checked = state.showLabel;
      document.getElementById('input-label-text').value = state.labelText;
      document.getElementById('select-label-font').value = state.labelFont;
      document.getElementById('color-label-text').value = state.labelTextColor;
      document.getElementById('hex-label-text').innerText = state.labelTextColor.toUpperCase();
      document.getElementById('color-label-border').value = state.labelStrokeColor;
      document.getElementById('hex-label-border').innerText = state.labelStrokeColor.toUpperCase();
      document.getElementById('input-label-size').value = state.labelTextSize;
      document.getElementById('val-label-size').innerText = state.labelTextSize;
      document.getElementById('input-label-x-offset').value = state.labelXOffset;
      document.getElementById('val-label-x-offset').innerText = state.labelXOffset;
      document.getElementById('input-label-y-offset').value = state.labelYOffset;
      document.getElementById('val-label-y-offset').innerText = state.labelYOffset;
      document.getElementById('select-text-anim').value = state.labelTextAnim;

      // Make sure correct fields are showing based on states
      document.getElementById('group-custom-emoji').style.display = state.iconPreset === 'emoji' ? 'block' : 'none';
      
      applyCustomColors();
    }

    // Capture values and update settings
    function updateSettings() {
      state.bubbleFill = document.getElementById('color-bubble-fill').value;
      state.bubbleStrokeStyle = document.getElementById('select-bubble-outline').value;
      state.bubbleStrokeWidth = parseInt(document.getElementById('input-bubble-stroke-width').value);
      state.bubbleStrokeColor = document.getElementById('color-bubble-stroke').value;
      state.bubbleScale = parseFloat(document.getElementById('input-bubble-scale').value);
      state.tailWidth = parseInt(document.getElementById('input-tail-width').value);
      state.tailHeight = parseInt(document.getElementById('input-tail-height').value);

      state.iconFill = document.getElementById('color-icon-fill').value;
      state.highlightStyle = document.getElementById('select-highlight-option').value;
      state.highlightWidth = parseInt(document.getElementById('input-highlight-width').value);
      state.iconTilt = parseInt(document.getElementById('input-icon-tilt').value);
      state.iconScale = parseFloat(document.getElementById('input-icon-scale').value);
      state.iconXOffset = parseInt(document.getElementById('input-icon-x-offset').value);
      state.iconYOffset = parseInt(document.getElementById('input-icon-y-offset').value);
      state.customEmoji = document.getElementById('input-custom-emoji').value;

      state.bubbleAnimType = document.getElementById('select-bubble-anim').value;
      state.bubbleAnimDuration = parseFloat(document.getElementById('input-bubble-anim-duration').value);
      state.bubbleAnimIntensity = parseFloat(document.getElementById('input-bubble-anim-intensity').value);

      state.iconAnimType = document.getElementById('select-icon-anim').value;
      state.iconAnimDuration = parseFloat(document.getElementById('input-icon-anim-duration').value);
      state.iconAnimIntensity = parseFloat(document.getElementById('input-icon-anim-intensity').value);

      state.showLabel = document.getElementById('checkbox-show-label').checked;
      state.labelText = document.getElementById('input-label-text').value;
      state.labelFont = document.getElementById('select-label-font').value;
      state.labelTextColor = document.getElementById('color-label-text').value;
      state.labelStrokeColor = document.getElementById('color-label-border').value;
      state.labelTextSize = parseInt(document.getElementById('input-label-size').value);
      state.labelXOffset = parseInt(document.getElementById('input-label-x-offset').value);
      state.labelYOffset = parseInt(document.getElementById('input-label-y-offset').value);
      state.labelTextAnim = document.getElementById('select-text-anim').value;

      // Label visibility
      elLabelBox.style.display = state.showLabel ? 'block' : 'none';

      // Update text UI values
      document.getElementById('hex-bubble-fill').innerText = state.bubbleFill.toUpperCase();
      document.getElementById('hex-bubble-stroke').innerText = state.bubbleStrokeColor.toUpperCase();
      document.getElementById('val-bubble-stroke-width').innerText = state.bubbleStrokeWidth;
      document.getElementById('val-bubble-scale').innerText = state.bubbleScale.toFixed(2);
      document.getElementById('val-tail-width').innerText = state.tailWidth;
      document.getElementById('val-tail-height').innerText = state.tailHeight;

      document.getElementById('hex-icon-fill').innerText = state.iconFill.toUpperCase();
      document.getElementById('val-highlight-width').innerText = state.highlightWidth;
      document.getElementById('val-icon-tilt').innerText = state.iconTilt;
      document.getElementById('val-icon-scale').innerText = state.iconScale.toFixed(2);
      document.getElementById('val-icon-x-offset').innerText = state.iconXOffset;
      document.getElementById('val-icon-y-offset').innerText = state.iconYOffset;

      document.getElementById('val-bubble-anim-duration').innerText = state.bubbleAnimDuration.toFixed(1);
      document.getElementById('val-bubble-anim-intensity').innerText = state.bubbleAnimIntensity.toFixed(1);
      document.getElementById('val-icon-anim-duration').innerText = state.iconAnimDuration.toFixed(1);
      document.getElementById('val-icon-anim-intensity').innerText = state.iconAnimIntensity.toFixed(1);

      document.getElementById('hex-label-text').innerText = state.labelTextColor.toUpperCase();
      document.getElementById('hex-label-border').innerText = state.labelStrokeColor.toUpperCase();
      document.getElementById('val-label-size').innerText = state.labelTextSize;
      document.getElementById('val-label-x-offset').innerText = state.labelXOffset;
      document.getElementById('val-label-y-offset').innerText = state.labelYOffset;

      applyCustomColors();
    }

    // Apply basic color styles and layouts instantly
    function applyCustomColors() {
      // Speech Bubble Colors
      elBubblePath.setAttribute('fill', state.bubbleFill);
      elBubblePath.setAttribute('stroke', state.bubbleStrokeColor);
      
      if (state.bubbleStrokeStyle === 'none') {
        elBubblePath.setAttribute('stroke-width', '0');
      } else {
        elBubblePath.setAttribute('stroke-width', state.bubbleStrokeWidth);
        if (state.bubbleStrokeStyle === 'dashed') {
          elBubblePath.setAttribute('stroke-dasharray', '15,10');
        } else {
          elBubblePath.removeAttribute('stroke-dasharray');
        }
      }

      // Dynamic path regeneration to apply Tail Width and Tail Height updates instantly
      elBubblePath.setAttribute('d', generateSpeechBubblePath(state.bubblePreset, state.tailWidth, state.tailHeight));

      // Icon settings
      if (state.iconPreset !== 'emoji') {
        const activeIconMain = document.getElementById('svg-icon-main');
        const activeHighlightLine = document.getElementById('svg-icon-highlight-line');
        const activeHighlightDot = document.getElementById('svg-icon-highlight-dot');
        const activeBlush = document.getElementById('svg-icon-blush');

        if (activeIconMain) {
          activeIconMain.setAttribute('fill', state.iconFill);
        }

        // Calculate highlights colors
        let highlightColor = state.bubbleFill; // Match background default
        if (state.highlightStyle === 'white') {
          highlightColor = '#FFFFFF';
        } else if (state.highlightStyle === 'accent') {
          highlightColor = '#FF85A2';
        }

        if (state.highlightStyle === 'none') {
          if (activeHighlightLine) activeHighlightLine.setAttribute('stroke-width', '0');
          if (activeHighlightDot) activeHighlightDot.setAttribute('fill', 'none');
          if (activeBlush) activeBlush.style.display = 'none';
        } else {
          if (activeHighlightLine) {
            activeHighlightLine.setAttribute('stroke', highlightColor);
            activeHighlightLine.setAttribute('stroke-width', state.highlightWidth);
          }
          if (activeHighlightDot) {
            activeHighlightDot.setAttribute('fill', highlightColor);
            activeHighlightDot.setAttribute('r', state.highlightWidth * 1.25);
          }
          
          if (activeBlush) {
            activeBlush.style.display = 'block';
            // Apply highlight color to Blush marks
            const blushPaths = activeBlush.querySelectorAll('path');
            blushPaths.forEach(p => {
              p.setAttribute('stroke', highlightColor);
              p.setAttribute('stroke-width', state.highlightWidth);
            });
            // If blush uses ellipses (like kitty face)
            const blushEllipses = activeBlush.querySelectorAll('ellipse');
            blushEllipses.forEach(e => {
              e.setAttribute('fill', highlightColor);
            });
          }
        }
      }

      // Label style details
      elLabelElem.innerText = state.labelText;
      elLabelElem.style.fontFamily = state.labelFont;
      elLabelElem.style.color = state.labelTextColor;
      elLabelBox.style.bottom = `${12 + state.labelYOffset}px`;
      elLabelBox.style.transform = `translateX(${state.labelXOffset}px)`;
      elLabelElem.style.fontSize = `${state.labelTextSize}px`;
      
      // Update text outline
      elLabelElem.style.textShadow = `
        -2px -2px 0px ${state.labelStrokeColor},
         2px -2px 0px ${state.labelStrokeColor},
        -2px  2px 0px ${state.labelStrokeColor},
         2px  2px 0px ${state.labelStrokeColor},
         0px  4px 8px rgba(0,0,0,0.3)
      `;
    }

    // Adjust speech bubble tail dynamically
    function generateSpeechBubblePath(type, tWidth, tHeight) {
      if (type === 'perfect') {
        return `M 80,45 C 80,45 110,40 200,40 C 290,40 320,45 320,45 C 340,55 350,85 350,155 C 350,225 340,255 320,265 C 300,275 ${200 + tWidth/2},275 ${200 + tWidth/2},275 L 200,${275 + tHeight} L ${200 - tWidth/2},275 C ${200 - tWidth/2},275 100,275 80,265 C 60,255 50,225 50,155 C 50,85 60,55 80,45 Z`;
      } else if (type === 'cloud') {
        return `M 130,70 C 110,65 80,85 80,120 C 60,130 50,165 70,190 C 60,210 70,240 100,250 C 110,260 140,270 ${200 - tWidth/2},260 L 200,${260 + tHeight} L ${200 + tWidth/2},260 C 260,270 290,260 300,250 C 330,240 340,210 330,190 C 350,165 340,130 320,120 C 320,85 290,65 270,70 C 250,55 210,55 200,65 C 190,55 150,55 130,70 Z`;
      } else if (type === 'pixel') {
        return `M 80,40 L 320,40 L 320,60 L 340,60 L 340,240 L 320,240 L 320,260 L ${200 + tWidth/2},260 L ${200 + tWidth/2},280 L 220,280 L 220,${260 + tHeight} L 180,${260 + tHeight} L 180,280 L ${200 - tWidth/2},280 L ${200 - tWidth/2},260 L 80,260 L 80,240 L 60,240 L 60,60 L 80,60 Z`;
      } else if (type === 'square') {
        return `M 50,40 L 350,40 L 350,260 L ${200 + tWidth/2},260 L 200,${260 + tHeight} L ${200 - tWidth/2},260 L 50,260 Z`;
      } else if (type === 'diamond_shape') {
        return `M 200,40 L 350,150 L ${200 + tWidth/2},260 L 200,${260 + tHeight} L ${200 - tWidth/2},260 L 50,150 Z`;
      } else {
        // Hand-drawn record.mp4 reference style
        return `M 200,40 C 290,40 350,85 350,150 C 350,215 290,260 ${200 + tWidth/2},260 L 200,${260 + tHeight} L ${200 - tWidth/2},260 C 110,260 50,215 50,150 C 50,85 110,40 200,40 Z`;
      }
    }

    // Load presets for speech bubble
    function loadBubblePreset(key) {
      state.bubblePreset = key;
      
      document.querySelectorAll('#panel-bubble .preset-btn').forEach(btn => btn.classList.remove('active'));
      if (typeof event !== 'undefined' && event && event.currentTarget) {
        event.currentTarget.classList.add('active');
      } else {
        const btn = document.querySelector(`#panel-bubble .preset-btn[onclick*="${key}"]`);
        if (btn) btn.classList.add('active');
      }

      if (key === 'record') {
        state.bubbleFill = '#FF7272';
        state.bubbleStrokeWidth = 8;
        state.bubbleStrokeStyle = 'solid';
        state.bubbleStrokeColor = '#4E1E00';
      } else if (key === 'perfect') {
        state.bubbleFill = '#FFD1BA';
        state.bubbleStrokeWidth = 6;
        state.bubbleStrokeStyle = 'solid';
        state.bubbleStrokeColor = '#4E1E00';
      } else if (key === 'cloud') {
        state.bubbleFill = '#FFF9F2';
        state.bubbleStrokeWidth = 8;
        state.bubbleStrokeStyle = 'solid';
        state.bubbleStrokeColor = '#4E1E00';
      } else if (key === 'pixel') {
        state.bubbleFill = '#D6C7FF';
        state.bubbleStrokeWidth = 8;
        state.bubbleStrokeStyle = 'solid';
        state.bubbleStrokeColor = '#120024';
      } else if (key === 'square') {
        state.bubbleFill = '#E2F0CB';
        state.bubbleStrokeWidth = 8;
        state.bubbleStrokeStyle = 'solid';
        state.bubbleStrokeColor = '#4E1E00';
      } else if (key === 'diamond_shape') {
        state.bubbleFill = '#FFD1BA';
        state.bubbleStrokeWidth = 8;
        state.bubbleStrokeStyle = 'solid';
        state.bubbleStrokeColor = '#4E1E00';
      }

      // Update path D
      elBubblePath.setAttribute('d', generateSpeechBubblePath(key, state.tailWidth, state.tailHeight));
      
      syncUIWithState();
      showToast(`Loaded ${key.toUpperCase()} bubble theme! 🌸`);
    }

    // Load different icon presets
    function loadIconPreset(key) {
      state.iconPreset = key;

      document.querySelectorAll('#panel-icon .preset-btn').forEach(btn => btn.classList.remove('active'));
      if (typeof event !== 'undefined' && event && event.currentTarget) {
        event.currentTarget.classList.add('active');
      } else {
        const btn = document.querySelector(`#panel-icon .preset-btn[onclick*="${key}"]`);
        if (btn) btn.classList.add('active');
      }

      // Adjust group display
      document.getElementById('group-custom-emoji').style.display = key === 'emoji' ? 'block' : 'none';

      // Load specific SVG elements
      if (key === 'heart') {
        // Re-inject heart paths inside group
        elIconGroup.innerHTML = `
          <path id="svg-icon-main" d="M 200,220 C 145,180 85,125 115,75 C 140,40 180,60 200,85 C 220,60 260,40 285,75 C 315,125 255,180 200,220 Z" fill="#FFFFFF" />
          <path id="svg-icon-highlight-line" d="M 142,150 C 135,162 145,175 165,185" fill="none" stroke="#FF7272" stroke-width="4" stroke-linecap="round" />
          <circle id="svg-icon-highlight-dot" cx="135" cy="130" r="5" fill="#FF7272" />
          <g id="svg-icon-blush">
            <path d="M 245,100 L 265,115" stroke="#FF7272" stroke-width="4" stroke-linecap="round" />
            <path d="M 255,95 L 248,118" stroke="#FF7272" stroke-width="4" stroke-linecap="round" />
          </g>
        `;
        state.iconFill = '#FFFFFF';
        state.iconTilt = -10;
        state.iconScale = 1.0;
        state.iconYOffset = -10;
      } else if (key === 'star') {
        // Twinkle hand drawn Star
        elIconGroup.innerHTML = `
          <path id="svg-icon-main" d="M 200,60 L 235,135 L 315,145 L 255,200 L 270,280 L 200,240 L 130,280 L 145,200 L 85,145 L 165,135 Z" fill="#FFF5C0" />
          <path id="svg-icon-highlight-line" d="M 175,130 C 160,140 165,160 180,170" fill="none" stroke="#FF7272" stroke-width="4" stroke-linecap="round" />
          <circle id="svg-icon-highlight-dot" cx="160" cy="115" r="5" fill="#FF7272" />
          <g id="svg-icon-blush">
            <path d="M 235,150 L 250,160" stroke="#FF7272" stroke-width="3" stroke-linecap="round" />
          </g>
        `;
        state.iconFill = '#FFF5C0';
        state.iconTilt = 0;
        state.iconScale = 0.95;
        state.iconYOffset = -15;
      } else if (key === 'crown') {
        // Cute Crown
        elIconGroup.innerHTML = `
          <path id="svg-icon-main" d="M 100,240 L 100,140 L 150,180 L 200,100 L 250,180 L 300,140 L 300,240 Z" fill="#FFEAA7" />
          <!-- Pearls / Gems -->
          <circle cx="100" cy="120" r="10" fill="#FFF5C0" />
          <circle cx="200" cy="80" r="12" fill="#FF85A2" />
          <circle cx="300" cy="120" r="10" fill="#FFF5C0" />
          <g id="svg-icon-blush">
            <path d="M 150,210 L 165,220" stroke="#FF7272" stroke-width="3" stroke-linecap="round" />
            <path d="M 235,210 L 250,220" stroke="#FF7272" stroke-width="3" stroke-linecap="round" />
          </g>
        `;
        state.iconFill = '#FFEAA7';
        state.iconTilt = 0;
        state.iconScale = 1.0;
        state.iconYOffset = -10;
      } else if (key === 'candy') {
        // Cute Candy Preset
        elIconGroup.innerHTML = `
          <g transform="translate(0, -10)">
            <!-- Left Tail -->
            <path d="M 160,150 L 110,115 C 100,135 100,165 110,185 Z" fill="#FFD1BA" stroke="#4E1E00" stroke-width="6" stroke-linejoin="round" />
            <path d="M 150,150 L 120,130 C 115,140 115,160 120,170 Z" fill="#FF85A2" />
            <!-- Right Tail -->
            <path d="M 240,150 L 290,115 C 300,135 300,165 290,185 Z" fill="#FFD1BA" stroke="#4E1E00" stroke-width="6" stroke-linejoin="round" />
            <path d="M 250,150 L 280,130 C 285,140 285,160 280,170 Z" fill="#FF85A2" />
            <!-- Main Round Candy Body -->
            <circle id="svg-icon-main" cx="200" cy="150" r="55" fill="#FF85A2" stroke="#4E1E00" stroke-width="6" />
            <!-- Candy Stripes -->
            <path d="M 165,125 Q 200,150 235,175 M 175,175 Q 200,150 225,125" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" />
            <path id="svg-icon-highlight-line" d="M 165,135 C 158,145 158,155 165,165" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
            <circle id="svg-icon-highlight-dot" cx="160" cy="125" r="4" fill="#FFFFFF" />
            <g id="svg-icon-blush">
              <ellipse cx="160" cy="165" rx="8" ry="4" fill="#FF7272" opacity="0.6" />
              <ellipse cx="240" cy="165" rx="8" ry="4" fill="#FF7272" opacity="0.6" />
            </g>
          </g>
        `;
        state.iconFill = '#FF85A2';
        state.iconTilt = 5;
        state.iconScale = 1.05;
        state.iconYOffset = -10;
      } else if (key === 'diamond') {
        // Cute Diamond
        elIconGroup.innerHTML = `
          <g transform="translate(0, -10)">
            <path id="svg-icon-main" d="M 150,100 L 250,100 L 290,140 L 200,220 L 110,140 Z" fill="#D6ECFF" stroke="#4E1E00" stroke-width="6" stroke-linejoin="round" />
            <!-- Facet lines -->
            <path d="M 150,100 L 165,140 L 200,220 L 235,140 L 250,100 M 110,140 L 290,140 M 165,140 L 200,100 L 235,140" fill="none" stroke="#4E1E00" stroke-width="5" stroke-linejoin="round" />
            <!-- Cute Highlight elements -->
            <path id="svg-icon-highlight-line" d="M 130,120 L 142,132" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
            <circle id="svg-icon-highlight-dot" cx="175" cy="115" r="5" fill="#FFFFFF" />
            <g id="svg-icon-blush">
              <ellipse cx="138" cy="165" rx="8" ry="4" fill="#FF7272" opacity="0.6" />
              <ellipse cx="262" cy="165" rx="8" ry="4" fill="#FF7272" opacity="0.6" />
            </g>
          </g>
        `;
        state.iconFill = '#D6ECFF';
        state.iconTilt = 0;
        state.iconScale = 1.0;
        state.iconYOffset = -10;
      } else if (key === 'coin') {
        // Cute Gold Coin
        elIconGroup.innerHTML = `
          <g transform="translate(0, -10)">
            <!-- Outer Rim -->
            <circle id="svg-icon-main" cx="200" cy="150" r="75" fill="#FFF5C0" stroke="#4E1E00" stroke-width="6" />
            <!-- Inner Rim -->
            <circle cx="200" cy="150" r="55" fill="none" stroke="#4E1E00" stroke-width="4" stroke-dasharray="8,6" />
            <!-- Center star details -->
            <path d="M 200,118 L 208,138 L 228,141 L 213,155 L 217,175 L 200,165 L 183,175 L 187,155 L 172,141 L 192,138 Z" fill="#FFEAA7" stroke="#4E1E00" stroke-width="4" stroke-linejoin="round" />
            <!-- Sparkle highlights -->
            <path id="svg-icon-highlight-line" d="M 155,115 C 145,130 142,145 148,160" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />
            <circle id="svg-icon-highlight-dot" cx="160" cy="105" r="5" fill="#FFFFFF" />
            <g id="svg-icon-blush">
              <ellipse cx="145" cy="150" rx="7" ry="4" fill="#FF7272" opacity="0.5" />
              <ellipse cx="255" cy="150" rx="7" ry="4" fill="#FF7272" opacity="0.5" />
            </g>
          </g>
        `;
        state.iconFill = '#FFF5C0';
        state.iconTilt = 0;
        state.iconScale = 1.0;
        state.iconYOffset = -10;
      } else if (key === 'emoji') {
        // Custom text renderer
        renderCustomEmojiIcon();
      }

      // Refresh cached elements
      reCacheElements();
      syncUIWithState();
      showToast(`Selected cute ${key.toUpperCase()} icon! ✨`);
    }

    // Re-cache dynamic elements inside group
    function reCacheElements() {
      window.elIconMain = document.getElementById('svg-icon-main');
      window.elHighlightLine = document.getElementById('svg-icon-highlight-line');
      window.elHighlightDot = document.getElementById('svg-icon-highlight-dot');
      window.elBlush = document.getElementById('svg-icon-blush');
    }

    // Render text/emoji directly inside the SVG
    function renderCustomEmojiIcon() {
      const escapedText = state.customEmoji.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      elIconGroup.innerHTML = `
        <text id="svg-icon-main" x="200" y="210" font-size="110" text-anchor="middle" font-family="'Fredoka', sans-serif" fill="${state.iconFill}">${escapedText}</text>
      `;
    }

    // Real-time dynamic loops calculation
    function startAnimationLoop() {
      function loop(timestamp) {
        if (!lastFrameTimestamp) lastFrameTimestamp = timestamp;
        
        if (!state.isPaused) {
          const delta = (timestamp - lastFrameTimestamp) / 1000;
          animTime += delta * state.playbackSpeed;
          
          // Loop length limit helper
          const maxLoopTime = 1.8; // Default looping length
          if (animTime >= maxLoopTime) {
            animTime = 0;
          }
          
          updateAnimationFrames(animTime);
        }
        
        lastFrameTimestamp = timestamp;
        animationFrameId = requestAnimationFrame(loop);
      }
      animationFrameId = requestAnimationFrame(loop);
    }

    // Parametric Frame Position Solver for exact looping
    function calculateTransforms(timeSec) {
      // 1. SPEECH BUBBLE PARAMETRIC PHYSICS
      let bubbleScaleX = 1;
      let bubbleScaleY = 1;
      let bubbleRotation = 0;
      let bubbleTranslateX = 0;
      let bubbleTranslateY = 0;

      const bT = state.bubbleAnimDuration;
      const bInt = state.bubbleAnimIntensity;
      const bPhase = (timeSec % bT) / bT; // 0 to 1

      if (state.bubbleAnimType === 'bounce') {
        // Cute squash & stretch bounce jump
        // 0 to 0.2: Squish down preparing to jump
        if (bPhase < 0.2) {
          let p = bPhase / 0.2;
          bubbleScaleY = 1 - 0.15 * Math.sin(p * Math.PI) * bInt;
          bubbleScaleX = 1 + 0.15 * Math.sin(p * Math.PI) * bInt;
        } 
        // 0.2 to 0.5: Stretch up and shoot
        else if (bPhase < 0.5) {
          let p = (bPhase - 0.2) / 0.3;
          bubbleTranslateY = -40 * Math.sin(p * Math.PI) * bInt;
          bubbleScaleY = 1 + 0.25 * Math.sin(p * Math.PI) * bInt;
          bubbleScaleX = 1 - 0.15 * Math.sin(p * Math.PI) * bInt;
        } 
        // 0.5 to 0.8: Settle bouncy recoil
        else if (bPhase < 0.8) {
          let p = (bPhase - 0.5) / 0.3;
          bubbleTranslateY = 10 * Math.sin(p * Math.PI) * bInt; // slightly down on landing
          bubbleScaleY = 1 - 0.08 * Math.sin(p * Math.PI) * bInt;
          bubbleScaleX = 1 + 0.08 * Math.sin(p * Math.PI) * bInt;
        }
        // 0.8 to 1.0: Settle back to standard
      } 
      else if (state.bubbleAnimType === 'pulse') {
        // Soft breathing scale
        const scale = 1 + 0.08 * Math.sin(2 * Math.PI * bPhase) * bInt;
        bubbleScaleX = scale;
        bubbleScaleY = scale;
      } 
      else if (state.bubbleAnimType === 'wobble') {
        // Cute sideways wobble rotate
        bubbleRotation = 10 * Math.sin(2 * Math.PI * bPhase) * Math.cos(4 * Math.PI * bPhase) * bInt;
      } 
      else if (state.bubbleAnimType === 'swing') {
        // Swing from a pivot top center
        bubbleRotation = 12 * Math.sin(2 * Math.PI * bPhase) * bInt;
        bubbleTranslateX = 10 * Math.sin(2 * Math.PI * bPhase) * bInt;
      } 
      else if (state.bubbleAnimType === 'shake') {
        // High frequency exciting shake
        bubbleTranslateX = 8 * Math.sin(10 * Math.PI * bPhase) * bInt;
        bubbleTranslateY = 4 * Math.cos(8 * Math.PI * bPhase) * bInt;
      }
      else if (state.bubbleAnimType === 'elastic-pop') {
        // High frequency jelly bounce
        const elastic = Math.sin(6 * Math.PI * bPhase) * Math.exp(-3 * bPhase) * bInt;
        bubbleScaleX = 1 + 0.2 * elastic;
        bubbleScaleY = 1 - 0.2 * elastic;
      }
      else if (state.bubbleAnimType === 'sideways-slide') {
        // Slide left, shake, slide right
        if (bPhase < 0.25) {
          let p = bPhase / 0.25;
          bubbleTranslateX = -60 * Math.sin(p * Math.PI / 2) * bInt;
        } else if (bPhase < 0.75) {
          let p = (bPhase - 0.25) / 0.5;
          bubbleTranslateX = (-60 + 8 * Math.sin(8 * Math.PI * p)) * bInt;
        } else {
          let p = (bPhase - 0.75) / 0.25;
          bubbleTranslateX = -60 * Math.cos(p * Math.PI / 2) * bInt;
        }
      }
      else if (state.bubbleAnimType === 'wave-bob') {
        // Gentle circular bubble wave bobbing
        bubbleTranslateX = 12 * Math.sin(2 * Math.PI * bPhase) * bInt;
        bubbleTranslateY = 12 * Math.cos(2 * Math.PI * bPhase) * bInt;
        bubbleRotation = 4 * Math.sin(2 * Math.PI * bPhase) * bInt;
      }
      else if (state.bubbleAnimType === 'glitch-jump') {
        // Deterministic random micro-glitches
        if (Math.sin(17 * bPhase) > 0.6) {
          bubbleTranslateX = 8 * Math.sin(23 * bPhase) * bInt;
          bubbleTranslateY = -4 * Math.cos(31 * bPhase) * bInt;
          bubbleScaleX = 1 + 0.08 * Math.sin(41 * bPhase) * bInt;
        }
      }

      // Combine customizable base scales
      bubbleScaleX *= state.bubbleScale;
      bubbleScaleY *= state.bubbleScale;


      // 2. ICON PARAMETRIC PHYSICS
      let iconScaleX = 1;
      let iconScaleY = 1;
      let iconRotation = state.iconTilt;
      let iconTranslateX = state.iconXOffset;
      let iconTranslateY = state.iconYOffset;

      const iT = state.iconAnimDuration;
      const iInt = state.iconAnimIntensity;
      const iPhase = (timeSec % iT) / iT; // 0 to 1

      if (state.iconAnimType === 'heartbeat') {
        // Double heartbeat pop thump-thump
        if (iPhase < 0.15) {
          let p = iPhase / 0.15;
          let pulse = 0.3 * Math.sin(p * Math.PI) * iInt;
          iconScaleX = 1 + pulse;
          iconScaleY = 1 + pulse;
        } else if (iPhase >= 0.2 && iPhase < 0.35) {
          let p = (iPhase - 0.2) / 0.15;
          let pulse = 0.15 * Math.sin(p * Math.PI) * iInt;
          iconScaleX = 1 + pulse;
          iconScaleY = 1 + pulse;
        }
      } 
      else if (state.iconAnimType === 'float') {
        // Soft floating bubble effect
        iconTranslateY += -15 * Math.sin(2 * Math.PI * iPhase) * iInt;
      } 
      else if (state.iconAnimType === 'spin') {
        // Full loop spinning
        iconRotation += 360 * iPhase * iInt;
      } 
      else if (state.iconAnimType === 'squish') {
        // Stretch side to side
        iconScaleX = 1 + 0.15 * Math.sin(2 * Math.PI * iPhase) * iInt;
        iconScaleY = 1 - 0.15 * Math.sin(2 * Math.PI * iPhase) * iInt;
      } 
      else if (state.iconAnimType === 'jiggle') {
        // Alternating jiggles
        iconRotation += 15 * Math.sin(4 * Math.PI * iPhase) * iInt;
      }
      else if (state.iconAnimType === 'wiggle-wave') {
        // Playful translation and tilt wave
        iconTranslateX += 16 * Math.sin(2 * Math.PI * iPhase) * iInt;
        iconRotation += 18 * Math.cos(2 * Math.PI * iPhase) * iInt;
      }
      else if (state.iconAnimType === 'blinky-shine') {
        // Magical scaling & rotation pulse
        iconRotation += 25 * Math.sin(2 * Math.PI * iPhase) * iInt;
        let shine = 1 + 0.15 * Math.sin(4 * Math.PI * iPhase) * iInt;
        iconScaleX *= shine;
        iconScaleY *= shine;
      }
      else if (state.iconAnimType === 'clockwork-swing') {
        // Clockwork pendulum sway
        iconRotation += 30 * Math.sin(2 * Math.PI * iPhase) * iInt;
        iconTranslateY += 8 * Math.abs(Math.sin(2 * Math.PI * iPhase)) * iInt;
      }
      else if (state.iconAnimType === 'hypnotic-spiral') {
        // Spiraling vortex effect
        iconRotation += 360 * iPhase * iInt;
        let pulse = 0.6 + 0.4 * Math.sin(2 * Math.PI * iPhase) * iInt;
        iconScaleX *= pulse;
        iconScaleY *= pulse;
      }

      iconScaleX *= state.iconScale;
      iconScaleY *= state.iconScale;


      // 3. TEXT LABEL PARAMETRIC PHYSICS
      let labelScale = 1;
      let labelTranslateY = 0;
      let labelRotation = 0;

      if (state.showLabel) {
        if (state.labelTextAnim === 'pulse') {
          labelScale = 1 + 0.08 * Math.sin(4 * Math.PI * (timeSec % 1.8) / 1.8);
        } else if (state.labelTextAnim === 'float') {
          labelTranslateY = -6 * Math.sin(2 * Math.PI * (timeSec % 1.8) / 1.8);
        } else if (state.labelTextAnim === 'jiggle') {
          labelRotation = 4 * Math.sin(4 * Math.PI * (timeSec % 1.8) / 1.8);
        }
      }

      return {
        bubble: {
          scaleX: bubbleScaleX,
          scaleY: bubbleScaleY,
          rotation: bubbleRotation,
          tx: bubbleTranslateX,
          ty: bubbleTranslateY
        },
        icon: {
          scaleX: iconScaleX,
          scaleY: iconScaleY,
          rotation: iconRotation,
          tx: iconTranslateX,
          ty: iconTranslateY
        },
        label: {
          scale: labelScale,
          ty: labelTranslateY,
          rotation: labelRotation
        }
      };
    }

    // Apply calculated metrics directly to HTML/SVG preview nodes
    function updateAnimationFrames(timeSec) {
      const frames = calculateTransforms(timeSec);

      // Bubble transforms - calculated relative to 200, 340 bottom-center pivot coordinates (standard SVG transform attribute)
      const elBubbleGroup = document.getElementById('svg-bubble-group');
      if (elBubbleGroup) {
        elBubbleGroup.setAttribute('transform', `
          translate(${frames.bubble.tx}, ${frames.bubble.ty}) 
          translate(200, 340) 
          rotate(${frames.bubble.rotation}) 
          scale(${frames.bubble.scaleX}, ${frames.bubble.scaleY}) 
          translate(-200, -340)
        `);
      }

      // Icon group transforms - calculated relative to 200, 200 center coordinates
      // Since SVG transform center point is critical, translate to 200, 200 first, rotate/scale, then restore
      elIconGroup.setAttribute('transform', `
        translate(200, 200) 
        translate(${frames.icon.tx}, ${frames.icon.ty}) 
        rotate(${frames.icon.rotation}) 
        scale(${frames.icon.scaleX}, ${frames.icon.scaleY}) 
        translate(-200, -200)
      `);

      // Handle emoji rendering refresh
      if (state.iconPreset === 'emoji') {
        const elEmojiText = document.getElementById('svg-icon-main');
        if (elEmojiText) {
          elEmojiText.textContent = state.customEmoji;
          elEmojiText.setAttribute('fill', state.iconFill);
        }
      }

      // Label text transforms
      if (state.showLabel) {
        elLabelElem.style.transform = `
          translateY(${frames.label.ty}px) 
          scale(${frames.label.scale}) 
          rotate(${frames.label.rotation}deg)
        `;
      }

      // Update Timeline progress
      const percent = (timeSec / 1.8) * 100;
      elTimelineFill.style.width = `${percent}%`;
      elTimelineLabel.innerText = `${timeSec.toFixed(1)}s / 1.8s`;
    }

    // Force animation parameters to match
    function syncAnimTimes() {
      const maxVal = Math.max(state.bubbleAnimDuration, state.iconAnimDuration);
      state.bubbleAnimDuration = maxVal;
      state.iconAnimDuration = maxVal;
      
      document.getElementById('input-bubble-anim-duration').value = maxVal;
      document.getElementById('input-icon-anim-duration').value = maxVal;
      
      updateSettings();
      showToast("Synchronized loop durations! 🔄🌸");
    }

    // Playback control state managers
    function togglePlayback() {
      state.isPaused = !state.isPaused;
      document.getElementById('btn-playback').innerText = state.isPaused ? '▶' : '⏸';
    }

    function resetAnimationTime() {
      animTime = 0;
      updateAnimationFrames(0);
    }

    // Tester background changer
    function changeTesterBg(bgClass) {
      const viewport = document.getElementById('canvas-viewport');
      viewport.className = ""; // Reset
      viewport.classList.add(`bg-${bgClass}`);

      document.querySelectorAll('.canvas-bg-toggle').forEach(btn => btn.classList.remove('active'));
      document.getElementById(`btn-bg-${bgClass}`).classList.add('active');
    }

    // Match resolution dropdown size
    function resizeCanvasViewport() {
      const resVal = parseInt(document.getElementById('select-export-resolution').value);
      const viewport = document.getElementById('canvas-viewport');
      viewport.style.width = `${resVal}px`;
      viewport.style.height = `${resVal}px`;
    }

    // Revert settings to default record.mp4 configuration
    function resetToReference() {
      state = {
        bubblePreset: 'record',
        bubbleFill: '#FF7272',
        bubbleStrokeStyle: 'solid',
        bubbleStrokeColor: '#4E1E00',
        bubbleStrokeWidth: 8,
        bubbleScale: 1.0,
        tailWidth: 40,
        tailHeight: 50,
        iconPreset: 'heart',
        iconFill: '#FFFFFF',
        highlightStyle: 'match',
        highlightWidth: 4,
        iconTilt: -10,
        iconScale: 1.0,
        iconXOffset: 0,
        iconYOffset: -10,
        customEmoji: '🐱',
        bubbleAnimType: 'bounce',
        bubbleAnimDuration: 1.8,
        bubbleAnimIntensity: 1.0,
        iconAnimType: 'heartbeat',
        iconAnimDuration: 1.2,
        iconAnimIntensity: 1.0,
        showLabel: true,
        labelText: 'NEW FOLLOWER!',
        labelFont: "'Fredoka', sans-serif",
        labelTextColor: '#FFFFFF',
        labelStrokeColor: '#4E1E00',
        labelTextSize: 24,
        labelXOffset: 0,
        labelYOffset: 0,
        labelTextAnim: 'float',
        playbackSpeed: 1.0,
        isPaused: false
      };

      // Reset DOM path
      elBubblePath.setAttribute('d', bubblePaths.record);
      
      // Load preset elements
      loadIconPreset('heart');
      syncUIWithState();
      updateSettings();
      showToast("Reset back to Very Rounded defaults! 🎬");
    }


    /* EXPORT COMPILE PROCESS (LOCAL GENERATOR) */
    function startCompileProcess() {
      // Pause playback while rendering
      state.isPaused = true;
      document.getElementById('btn-playback').innerText = '▶';

      // Capture render requirements
      const targetSize = parseInt(document.getElementById('select-export-resolution').value);
      const fps = parseInt(document.getElementById('select-export-fps').value);
      const duration = parseFloat(document.getElementById('select-export-duration').value);
      const transparencyMode = document.getElementById('select-export-transparency').value;
      const exportFormat = document.getElementById('select-export-format').value;

      // 1. Display Progress Overlay inside compilation preview
      const previewContainer = document.getElementById('export-preview-container');
      previewContainer.innerHTML = `
        <div class="spinner"></div>
        <div class="rendering-text" id="render-status">Initializing render pipeline...</div>
      `;
      document.getElementById('export-modal-backdrop').classList.add('active');

      const totalFrames = Math.ceil(duration * fps);
      const frameIntervalSec = duration / totalFrames;
      const imagesArray = [];
      let renderedCount = 0;

      // Create a virtual canvas scaled precisely to requested resolution
      const renderCanvas = document.createElement('canvas');
      renderCanvas.width = targetSize;
      renderCanvas.height = targetSize;
      const renderCtx = renderCanvas.getContext('2d');

      // Create an XML serializer to parse our active styling SVG content
      const svgElem = document.getElementById('alert-speech-bubble').cloneNode(true);
      
      // Ensure clone dimensions match
      svgElem.setAttribute('width', 600);
      svgElem.setAttribute('height', 600);

      // Create text label element if requested to overlay on canvas
      const labelTextCopy = state.showLabel ? document.getElementById('alert-label-elem').cloneNode(true) : null;

      // WebM recording variables
      let mediaRecorder = null;
      let chunks = [];

      if (exportFormat === 'webm') {
        const stream = renderCanvas.captureStream(fps);
        let options = { videoBitsPerSecond: 2500000 };
        if (typeof MediaRecorder !== 'undefined') {
          if (MediaRecorder.isTypeSupported('video/webm;codecs=vp9')) {
            options.mimeType = 'video/webm;codecs=vp9';
          } else if (MediaRecorder.isTypeSupported('video/webm;codecs=vp8')) {
            options.mimeType = 'video/webm;codecs=vp8';
          } else if (MediaRecorder.isTypeSupported('video/webm')) {
            options.mimeType = 'video/webm';
          }
          try {
            mediaRecorder = new MediaRecorder(stream, options);
            mediaRecorder.ondataavailable = e => { if (e.data.size > 0) chunks.push(e.data); };
            mediaRecorder.onstop = () => {
              const webmBlob = new Blob(chunks, { type: 'video/webm' });
              const webmDataUrl = URL.createObjectURL(webmBlob);
              
              previewContainer.innerHTML = `
                <video id="exported-webm-video" src="${webmDataUrl}" autoplay loop muted playsinline style="max-width: 100%; max-height: 180px; border-radius: var(--radius-sm); z-index: 2;"></video>
              `;
              
              const downloadBtn = document.getElementById('btn-download-alert');
              downloadBtn.href = webmDataUrl;
              downloadBtn.download = `tokialert_${state.bubblePreset}_${state.iconPreset}.webm`;
              downloadBtn.innerText = "💾 Download WebM 💾";
              
              showToast("WebM Alert Compiled Successfully! 🍬🌸");
            };
            mediaRecorder.start();
          } catch (err) {
            console.error("MediaRecorder start failed", err);
          }
        }
      }

      // Shared drawer function to render a specific loop timestamp onto the canvas
      function drawFrameToCanvas(currentFrameTime, callback) {
        // Calculate active transformation states
        const transforms = calculateTransforms(currentFrameTime);

        // Apply transformations directly to cloned SVG nodes for accurate capturing
        const cloneBubble = svgElem.querySelector('#svg-bubble-path');
        const cloneIconGroup = svgElem.querySelector('#svg-icon-group');
        const cloneHighlightLine = svgElem.querySelector('#svg-icon-highlight-line');
        const cloneHighlightDot = svgElem.querySelector('#svg-icon-highlight-dot');
        const cloneBlush = svgElem.querySelector('#svg-icon-blush');

        // Speech Bubble dynamic path updates if customized
        cloneBubble.setAttribute('d', generateSpeechBubblePath(state.bubblePreset, state.tailWidth, state.tailHeight));
        cloneBubble.setAttribute('fill', state.bubbleFill);
        cloneBubble.setAttribute('stroke', state.bubbleStrokeColor);
        if (state.bubbleStrokeStyle === 'none') {
          cloneBubble.setAttribute('stroke-width', '0');
        } else {
          cloneBubble.setAttribute('stroke-width', state.bubbleStrokeWidth);
        }

        // Apply transformations directly to the cloned SVG group for identical rendering
        const cloneBubbleGroup = svgElem.querySelector('#svg-bubble-group');
        if (cloneBubbleGroup) {
          cloneBubbleGroup.setAttribute('transform', `
            translate(${transforms.bubble.tx}, ${transforms.bubble.ty}) 
            translate(200, 340) 
            rotate(${transforms.bubble.rotation}) 
            scale(${transforms.bubble.scaleX}, ${transforms.bubble.scaleY}) 
            translate(-200, -340)
          `);
        }

        cloneIconGroup.setAttribute('transform', `
          translate(200, 200) 
          translate(${transforms.icon.tx}, ${transforms.icon.ty}) 
          rotate(${transforms.icon.rotation}) 
          scale(${transforms.icon.scaleX}, ${transforms.icon.scaleY}) 
          translate(-200, -200)
        `);

        // Check highlights matches
        let highlightColor = state.bubbleFill;
        if (state.highlightStyle === 'white') highlightColor = '#FFFFFF';
        if (state.highlightStyle === 'accent') highlightColor = '#FF85A2';

        if (state.highlightStyle === 'none') {
          if (cloneHighlightLine) cloneHighlightLine.setAttribute('stroke-width', '0');
          if (cloneHighlightDot) cloneHighlightDot.setAttribute('fill', 'none');
          if (cloneBlush) cloneBlush.style.display = 'none';
        } else {
          if (cloneHighlightLine) {
            cloneHighlightLine.setAttribute('stroke', highlightColor);
            cloneHighlightLine.setAttribute('stroke-width', state.highlightWidth);
          }
          if (cloneHighlightDot) {
            cloneHighlightDot.setAttribute('fill', highlightColor);
            cloneHighlightDot.setAttribute('r', state.highlightWidth * 1.25);
          }
          if (cloneBlush) {
            cloneBlush.style.display = 'block';
            cloneBlush.querySelectorAll('path').forEach(p => {
              p.setAttribute('stroke', highlightColor);
              p.setAttribute('stroke-width', state.highlightWidth);
            });
          }
        }

        // Handle custom emojis
        if (state.iconPreset === 'emoji') {
          const cloneEmojiText = svgElem.querySelector('#svg-icon-main');
          if (cloneEmojiText) {
            cloneEmojiText.textContent = state.customEmoji;
            cloneEmojiText.setAttribute('fill', state.iconFill);
          }
        }

        // Convert the updated SVG frame directly into a loadable Image object
        const svgString = new XMLSerializer().serializeToString(svgElem);
        const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(svgBlob);
        
        const img = new Image();
        img.onload = function() {
          // Clear current virtual canvas context
          renderCtx.clearRect(0, 0, targetSize, targetSize);

          // Apply requested background color or transparency chroma overlay
          if (transparencyMode === '#00FF00') {
            renderCtx.fillStyle = '#00FF00';
            renderCtx.fillRect(0, 0, targetSize, targetSize);
          } else if (transparencyMode === 'bubble') {
            renderCtx.fillStyle = state.bubbleFill;
            renderCtx.fillRect(0, 0, targetSize, targetSize);
          } else if (transparencyMode === 'transparent') {
            // Transparent GIF rendering uses clear background colors
            if (exportFormat === 'webm') {
              renderCtx.clearRect(0, 0, targetSize, targetSize);
            } else {
              renderCtx.fillStyle = '#00FF00';
              renderCtx.fillRect(0, 0, targetSize, targetSize);
            }
          }

          // Draw speech bubble frame
          const svgScaleRatio = targetSize / 600;
          
          renderCtx.save();
          renderCtx.scale(svgScaleRatio, svgScaleRatio);
          renderCtx.drawImage(img, 0, 0);
          renderCtx.restore();

          // Render bottom text layer label text matches
          if (state.showLabel && labelTextCopy) {
            renderCtx.save();
            renderCtx.font = `700 ${state.labelTextSize * svgScaleRatio}px ${state.labelFont}`;
            renderCtx.textAlign = 'center';
            renderCtx.textBaseline = 'middle';
            
            // Apply text outline metrics
            renderCtx.strokeStyle = state.labelStrokeColor;
            renderCtx.lineWidth = 6 * svgScaleRatio;
            renderCtx.lineJoin = 'round';
            renderCtx.fillStyle = state.labelTextColor;

            const textX = (targetSize / 2) + (state.labelXOffset * svgScaleRatio);
            const textY = (408 - state.labelYOffset) * svgScaleRatio;

            let currentTextY = textY + (transforms.label.ty * svgScaleRatio);
            
            renderCtx.translate(textX, currentTextY);
            renderCtx.rotate(transforms.label.rotation * Math.PI / 180);
            renderCtx.scale(transforms.label.scale, transforms.label.scale);

            renderCtx.strokeText(state.labelText, 0, 0);
            renderCtx.fillText(state.labelText, 0, 0);
            renderCtx.restore();
          }

          URL.revokeObjectURL(url);
          if (callback) callback();
        };
        img.src = url;
      }

      // Launch renderer loops
      if (exportFormat === 'webm') {
        let recordStartTime = null;
        
        function recordLoop(timestamp) {
          if (!recordStartTime) recordStartTime = timestamp;
          const elapsedSec = (timestamp - recordStartTime) / 1000;
          
          if (elapsedSec >= duration) {
            document.getElementById('render-status').innerText = `Finalizing WebM video capture...`;
            if (mediaRecorder && mediaRecorder.state !== 'inactive') {
              mediaRecorder.stop();
            }
            return;
          }
          
          document.getElementById('render-status').innerText = `Capturing WebM loop... ${Math.round((elapsedSec/duration)*100)}%`;
          
          // Draw the exact frame for elapsedSec and trigger next requestAnimationFrame
          drawFrameToCanvas(elapsedSec, () => {
            requestAnimationFrame(recordLoop);
          });
        }
        
        // Start the loop
        requestAnimationFrame(recordLoop);
      } else {
        // Offline fast frame exporter for GIF
        function renderNextFrame(frameIndex) {
          if (frameIndex >= totalFrames) {
            // Finished rendering all frames! Start GIF encoder compilation
            document.getElementById('render-status').innerText = `Assembling frames into transparent GIF...`;
            compileGifAssets(imagesArray, targetSize, fps, transparencyMode);
            return;
          }

          document.getElementById('render-status').innerText = `Rendering frame ${frameIndex + 1}/${totalFrames} (${Math.round((frameIndex/totalFrames)*100)}%)`;

          const currentFrameTime = frameIndex * frameIntervalSec;
          drawFrameToCanvas(currentFrameTime, () => {
            imagesArray.push(renderCanvas.toDataURL('image/png'));
            setTimeout(() => {
              renderNextFrame(frameIndex + 1);
            }, 10);
          });
        }
        renderNextFrame(0);
      }
    }

    // Assemble completed frames arrays using gifshot
    function compileGifAssets(images, targetSize, fps, transparencyMode) {
      const isTransparent = transparencyMode === 'transparent';
      
      gifshot.createGIF({
        images: images,
        gifWidth: targetSize,
        gifHeight: targetSize,
        interval: 1 / fps,
        numFrames: images.length,
        transparent: isTransparent ? '#00FF00' : null, // Sets GIF index transparent color
        frameDuration: Math.round(100 / fps), // scale to hundredths of second for GIF standard
        sampleInterval: 8,
        numWorkers: 2
      }, function(obj) {
        if (!obj.error) {
          const gifDataUrl = obj.image;
          
          // Inject output preview matches
          const previewContainer = document.getElementById('export-preview-container');
          previewContainer.innerHTML = `<img id="exported-gif-image" src="${gifDataUrl}" alt="Kawaii Animated Alert">`;
          
          // Update download buttons
          const downloadBtn = document.getElementById('btn-download-alert');
          downloadBtn.href = gifDataUrl;
          downloadBtn.download = `tokialert_${state.bubblePreset}_${state.iconPreset}.gif`;
          
          showToast("Twitch Alert GIF Compiled Successfully! 🍬🌸");
        } else {
          console.error("Compilation failed", obj.error);
          document.getElementById('export-preview-container').innerHTML = `
            <div style="text-align: center; color: var(--candy-pink); padding: 20px;">
              <span>❌ Compilation failed: ${obj.errorMsg || 'Unknown error'}</span>
            </div>
          `;
        }
      });
    }

    function closeExportModal() {
      document.getElementById('export-modal-backdrop').classList.remove('active');
      // Resume preview loops
      state.isPaused = false;
      document.getElementById('btn-playback').innerText = '⏸';
    }

    // Display a quick toast alert
    function showToast(msg) {
      const toast = document.getElementById('toast');
      toast.innerText = msg;
      toast.classList.add('active');
      setTimeout(() => {
        toast.classList.remove('active');
      }, 3000);
    }