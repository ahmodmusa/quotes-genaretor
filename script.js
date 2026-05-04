let currentDesign = 'd1';
let customBgColor = null;
let customTextColors = { quote: null, author: null, site: null };
let customTextAlign = 'center';
let customBorder = { color: null, thickness: 0 };
let customShadows = { text: false, box: false };
let customIcon = null;

const designs = {
  d1: () => `
    <div class="poster-quote" id="quoteEl"></div>
    <div class="divider"></div>
    <div class="poster-author" id="authorEl"></div>
    <div class="poster-site" id="siteEl"></div>
  `,
  d2: () => `
    <div class="inner-border"></div>
    <div class="corner c-tl"></div>
    <div class="corner c-tr"></div>
    <div class="corner c-bl"></div>
    <div class="corner c-br"></div>
    <div class="open-q">"</div>
    <div class="poster-quote" id="quoteEl"></div>
    <div class="poster-author" id="authorEl"></div>
    <div class="poster-site" id="siteEl"></div>
  `,
  d3: () => `
    <div class="stars"></div>
    <div class="top-icon">✦</div>
    <div class="poster-quote" id="quoteEl"></div>
    <div class="glow-line"></div>
    <div class="poster-author" id="authorEl"></div>
    <div class="poster-site" id="siteEl"></div>
  `,
  d4: () => `
    <div class="fire-top">🔥</div>
    <div class="h-line"></div>
    <div class="poster-quote" id="quoteEl"></div>
    <div class="h-line"></div>
    <div class="poster-author" id="authorEl"></div>
    <div class="poster-site" id="siteEl"></div>
  `,
  d5: () => `
    <div class="leaf-bg"></div>
    <div class="leaf-icon">🌿</div>
    <div class="gold-bar"></div>
    <div class="poster-quote" id="quoteEl"></div>
    <div class="gold-bar-bot"></div>
    <div class="poster-author" id="authorEl"></div>
    <div class="poster-site" id="siteEl"></div>
  `,
  d6: () => `
    <div class="gold-frame"></div>
    <div class="gold-corner gc-tl"></div>
    <div class="gold-corner gc-tr"></div>
    <div class="gold-corner gc-bl"></div>
    <div class="gold-corner gc-br"></div>
    <div class="diamond">◆</div>
    <div class="poster-quote" id="quoteEl"></div>
    <div class="diamond">◆</div>
    <div class="poster-author" id="authorEl"></div>
    <div class="poster-site" id="siteEl"></div>
  `,
  d7: () => `
    <div class="bronze-frame"></div>
    <div class="poster-quote" id="quoteEl"></div>
    <div class="bronze-line"></div>
    <div class="poster-author" id="authorEl"></div>
    <div class="poster-site" id="siteEl"></div>
  `,
  d8: () => `
    <div class="crown">👑</div>
    <div class="poster-quote" id="quoteEl"></div>
    <div class="purple-line"></div>
    <div class="poster-author" id="authorEl"></div>
    <div class="poster-site" id="siteEl"></div>
  `,
  d9: () => `
    <div class="wave-icon">🌊</div>
    <div class="poster-quote" id="quoteEl"></div>
    <div class="poster-author" id="authorEl"></div>
    <div class="wave"></div>
    <div class="poster-site" id="siteEl"></div>
  `,
  d10: () => `
    <div class="rose-icon">🌹</div>
    <div class="poster-quote" id="quoteEl"></div>
    <div class="rose-line"></div>
    <div class="poster-author" id="authorEl"></div>
    <div class="poster-site" id="siteEl"></div>
  `,
  d11: () => `
    <div class="nature-icon">🌿</div>
    <div class="poster-quote" id="quoteEl"></div>
    <div class="emerald-bar"></div>
    <div class="poster-author" id="authorEl"></div>
    <div class="poster-site" id="siteEl"></div>
  `,
  d12: () => `
    <div class="sun-icon">🌅</div>
    <div class="poster-quote" id="quoteEl"></div>
    <div class="amber-line"></div>
    <div class="poster-author" id="authorEl"></div>
    <div class="poster-site" id="siteEl"></div>
  `,
};

window.fillText = function() {
  const q = document.getElementById('quoteEl');
  const a = document.getElementById('authorEl');
  const s = document.getElementById('siteEl');
  if (q) q.textContent = document.getElementById('quoteInput').value || 'আপনার উদ্ধৃতি এখানে আসবে...';
  if (a) a.textContent = (currentDesign === 'd1' ? '— ' : '') + (document.getElementById('authorInput').value || 'লেখক');
  if (s) s.textContent = document.getElementById('siteInput').value || 'www.yoursite.com';
}

window.selectDesign = function(el, d) {
  document.querySelectorAll('.design-thumb').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  currentDesign = d;
  const poster = document.getElementById('poster');
  poster.className = d;
  poster.innerHTML = designs[d]();
  fillText();
  // Preserve text size when switching designs
  const currentScale = document.getElementById('sizeSlider').value;
  updateTextSize(currentScale);
  // Preserve font when switching designs
  const currentFont = document.getElementById('fontSelector').value;
  updateFont(currentFont);
  // Preserve custom background color when switching designs
  if (customBgColor) {
    updateBgColor(customBgColor);
  }
  // Preserve custom text colors when switching designs
  if (customTextColors.quote) updateTextColor('quote', customTextColors.quote);
  if (customTextColors.author) updateTextColor('author', customTextColors.author);
  if (customTextColors.site) updateTextColor('site', customTextColors.site);
  // Preserve text alignment when switching designs
  updateTextAlign(customTextAlign);
  // Preserve border when switching designs
  if (customBorder.thickness > 0) {
    updateBorder(customBorder.color, customBorder.thickness);
  }
  // Preserve shadows when switching designs
  if (customShadows.text) updateTextShadow(true);
  if (customShadows.box) updateBoxShadow(true);
  // Preserve icon when switching designs
  if (customIcon) addIcon(customIcon);
}

// Initialize when DOM is ready
function init() {
  // Initial fill
  fillText();

  // Live update event listeners
  ['quoteInput','authorInput','siteInput'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        fillText();
        updateTextSize(document.getElementById('sizeSlider').value);
      });
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Font selection control
window.updateFont = function(fontFamily) {
  const quoteEl = document.getElementById('quoteEl');
  const authorEl = document.getElementById('authorEl');
  const siteEl = document.getElementById('siteEl');

  if (quoteEl) quoteEl.style.setProperty('font-family', fontFamily, 'important');
  if (authorEl) authorEl.style.setProperty('font-family', fontFamily, 'important');
  if (siteEl) siteEl.style.setProperty('font-family', fontFamily, 'important');
}

// Background color control
window.updateBgColor = function(color) {
  customBgColor = color;
  const poster = document.getElementById('poster');
  if (poster) {
    poster.style.setProperty('background', color, 'important');
    poster.style.setProperty('background-image', 'none', 'important');
  }
}

window.resetBgColor = function() {
  customBgColor = null;
  const poster = document.getElementById('poster');
  if (poster) {
    poster.style.background = '';
    poster.style.backgroundImage = '';
  }
  document.getElementById('bgColorPicker').value = '#0d0d2b';
}

// Text color control
window.updateTextColor = function(type, color) {
  customTextColors[type] = color;
  const el = document.getElementById(type === 'quote' ? 'quoteEl' : type === 'author' ? 'authorEl' : 'siteEl');
  if (el) el.style.setProperty('color', color, 'important');
}

// Text alignment control
window.updateTextAlign = function(align) {
  customTextAlign = align;
  const poster = document.getElementById('poster');
  if (poster) poster.style.setProperty('text-align', align, 'important');

  // Update button styles
  document.getElementById('alignLeft').style.background = align === 'left' ? 'var(--accent)' : 'var(--surface)';
  document.getElementById('alignLeft').style.borderColor = align === 'left' ? 'var(--accent)' : 'var(--border)';
  document.getElementById('alignLeft').style.color = align === 'left' ? '#fff' : 'var(--text)';

  document.getElementById('alignCenter').style.background = align === 'center' ? 'var(--accent)' : 'var(--surface)';
  document.getElementById('alignCenter').style.borderColor = align === 'center' ? 'var(--accent)' : 'var(--border)';
  document.getElementById('alignCenter').style.color = align === 'center' ? '#fff' : 'var(--text)';

  document.getElementById('alignRight').style.background = align === 'right' ? 'var(--accent)' : 'var(--surface)';
  document.getElementById('alignRight').style.borderColor = align === 'right' ? 'var(--accent)' : 'var(--border)';
  document.getElementById('alignRight').style.color = align === 'right' ? '#fff' : 'var(--text)';
}

// Border control
window.updateBorder = function(color, thickness) {
  if (color !== null) customBorder.color = color;
  if (thickness !== null) {
    customBorder.thickness = parseInt(thickness);
    document.getElementById('borderThicknessValue').textContent = thickness + 'px';
  }

  const poster = document.getElementById('poster');
  if (poster) {
    if (customBorder.thickness > 0) {
      poster.style.setProperty('border', `${customBorder.thickness}px solid ${customBorder.color || '#f4a500'}`, 'important');
    } else {
      poster.style.removeProperty('border');
    }
  }
}

// Shadow effects control
window.updateTextShadow = function(enabled) {
  customShadows.text = enabled;
  const quoteEl = document.getElementById('quoteEl');
  const authorEl = document.getElementById('authorEl');
  const siteEl = document.getElementById('siteEl');

  const shadowValue = enabled ? '2px 2px 4px rgba(0,0,0,0.5)' : '';
  if (quoteEl) quoteEl.style.setProperty('text-shadow', shadowValue, 'important');
  if (authorEl) authorEl.style.setProperty('text-shadow', shadowValue, 'important');
  if (siteEl) siteEl.style.setProperty('text-shadow', shadowValue, 'important');
}

window.updateBoxShadow = function(enabled) {
  customShadows.box = enabled;
  const poster = document.getElementById('poster');
  if (poster) {
    poster.style.setProperty('box-shadow', enabled ? '0 0 20px rgba(244, 165, 0, 0.5)' : '', 'important');
  }
}

// Icon control
window.addIcon = function(icon) {
  if (!icon) {
    console.error('No icon provided');
    return;
  }
  
  customIcon = icon;
  const poster = document.getElementById('poster');
  const quoteEl = document.getElementById('quoteEl');
  
  if (!poster) {
    console.error('Poster element not found');
    return;
  }
  
  if (!quoteEl) {
    console.error('Quote element not found');
    return;
  }
  
  try {
    // Remove existing custom icon if any
    const existingIcon = poster.querySelector('.custom-icon');
    if (existingIcon) existingIcon.remove();

    // Remove design-specific icons to prevent duplicates
    const designIcons = poster.querySelectorAll('.top-icon, .fire-top, .leaf-icon, .diamond, .crown, .wave-icon, .rose-icon, .nature-icon, .sun-icon');
    designIcons.forEach(el => el.remove());

    // Add new icon above the quote text
    const iconEl = document.createElement('div');
    iconEl.className = 'custom-icon';
    iconEl.textContent = icon;
    
    // Position the icon above the quote element
    const quoteRect = quoteEl.getBoundingClientRect();
    const posterRect = poster.getBoundingClientRect();
    const relativeTop = quoteRect.top - posterRect.top - 80; // 80px above quote for better gap
    
    iconEl.style.cssText = `position: absolute; top: ${relativeTop}px; left: 50%; transform: translateX(-50%); font-size: 2.5rem; z-index: 10; user-select: text; cursor: text;`;
    poster.appendChild(iconEl);
  } catch(e) {
    console.error('Failed to add icon:', e);
  }
}

window.removeIcon = function() {
  customIcon = null;
  const poster = document.getElementById('poster');
  if (poster) {
    const existingIcon = poster.querySelector('.custom-icon');
    if (existingIcon) existingIcon.remove();
  }
}

// Text size control
window.updateTextSize = function(scale) {
  const quoteEl = document.getElementById('quoteEl');
  const authorEl = document.getElementById('authorEl');
  if (quoteEl) {
    // Get base font size from computed style or use default
    const baseSizes = {
      d1: {
        quote: '1.35rem',
        author: '0.88rem'
      },
      d2: {
        quote: '1.28rem',
        author: '0.85rem'
      },
      d3: {
        quote: '1.28rem',
        author: '0.85rem'
      },
      d4: {
        quote: '1.28rem',
        author: '0.85rem'
      },
      d5: {
        quote: '1.28rem',
        author: '0.85rem'
      },
      d6: {
        quote: '1.28rem',
        author: '0.85rem'
      },
      d7: {
        quote: '1.28rem',
        author: '0.85rem'
      },
      d8: {
        quote: '1.28rem',
        author: '0.85rem'
      },
      d9: {
        quote: '1.28rem',
        author: '0.85rem'
      },
      d10: {
        quote: '1.28rem',
        author: '0.85rem'
      },
      d11: {
        quote: '1.28rem',
        author: '0.85rem'
      },
      d12: {
        quote: '1.28rem',
        author: '0.85rem'
      }
    };
    const baseSize = baseSizes[currentDesign] || {
      quote: '1.3rem',
      author: '0.85rem'
    };
    // Convert to number, apply scale, set as rem
    const baseNumQuote = parseFloat(baseSize.quote);
    const baseNumAuthor = parseFloat(baseSize.author);
    const newSizeQuote = (baseNumQuote * scale).toFixed(2) + 'rem';
    const newSizeAuthor = (baseNumAuthor * scale).toFixed(2) + 'rem';
    quoteEl.style.fontSize = newSizeQuote;
    if (authorEl) authorEl.style.fontSize = newSizeAuthor;
  }
  
  // Update icon position if icon exists
  if (customIcon) {
    const poster = document.getElementById('poster');
    const iconEl = poster.querySelector('.custom-icon');
    if (iconEl && quoteEl) {
      // Recalculate icon position based on new quote position
      const quoteRect = quoteEl.getBoundingClientRect();
      const posterRect = poster.getBoundingClientRect();
      const relativeTop = quoteRect.top - posterRect.top - 80; // 80px above quote
      iconEl.style.top = relativeTop + 'px';
    }
  }
}

// Download
window.downloadPoster = async function() {
  const btn = document.querySelector('.btn-download');
  if (!btn) {
    console.error('Download button not found');
    return;
  }
  
  btn.textContent = '⏳ তৈরি হচ্ছে...';
  btn.disabled = true;

  const posterOuter = document.querySelector('.poster-outer');
  if (!posterOuter) {
    console.error('Poster element not found');
    btn.textContent = '⬇ পোস্টার ডাউনলোড করুন';
    btn.disabled = false;
    alert('পোস্টার এলিমেন্ট পাওয়া যায়নি। পুনরায় চেষ্টা করুন।');
    return;
  }

  const W = 1080, H = 1080;

  try {
    const canvas = await html2canvas(posterOuter, {
      scale: W / posterOuter.offsetWidth,
      useCORS: true,
      backgroundColor: null,
      logging: false
    });

    if (!canvas) {
      throw new Error('Canvas generation failed');
    }

    const link = document.createElement('a');
    link.download = 'bangla-poster.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  } catch(e) {
    console.error('Download failed:', e);
    alert('ডাউনলোড করতে সমস্যা হয়েছে। পুনরায় চেষ্টা করুন।');
  } finally {
    btn.textContent = '⬇ পোস্টার ডাউনলোড করুন';
    btn.disabled = false;
  }
}

// Toast notification system
window.showToast = function(message, type = 'success', duration = 3000) {
  // Remove existing toast if any
  const existingToast = document.querySelector('.toast');
  if (existingToast) existingToast.remove();

  // Create new toast
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  // Show toast
  setTimeout(() => toast.classList.add('show'), 10);

  // Hide and remove toast
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// Enhanced download with toast feedback
window.downloadPoster = async function() {
  const btn = document.querySelector('.btn-download');
  if (!btn) {
    console.error('Download button not found');
    return;
  }
  
  const originalText = btn.textContent;
  btn.innerHTML = '<span class="loading-spinner"></span> তৈরি হচ্ছে...';
  btn.disabled = true;

  const posterOuter = document.querySelector('.poster-outer');
  if (!posterOuter) {
    console.error('Poster element not found');
    btn.textContent = originalText;
    btn.disabled = false;
    showToast('পোস্টার এলিমেন্ট পাওয়া যায়নি।', 'error');
    return;
  }

  const W = 1080, H = 1080;

  try {
    const canvas = await html2canvas(posterOuter, {
      scale: W / posterOuter.offsetWidth,
      useCORS: true,
      backgroundColor: null,
      logging: false
    });

    if (!canvas) {
      throw new Error('Canvas generation failed');
    }

    const link = document.createElement('a');
    link.download = 'bangla-poster.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    
    // Success feedback
    btn.classList.add('success-animation');
    showToast('পোস্টার সফলভাবে ডাউনলোড হয়েছে!', 'success');
    
    setTimeout(() => btn.classList.remove('success-animation'), 600);
  } catch(e) {
    console.error('Download failed:', e);
    btn.classList.add('error-animation');
    showToast('ডাউনলোড করতে সমস্যা হয়েছে। পুনরায় চেষ্টা করুন।', 'error');
    
    setTimeout(() => btn.classList.remove('error-animation'), 300);
  } finally {
    btn.textContent = originalText;
    btn.disabled = false;
  }
}

// Enhanced icon feedback
window.addIcon = function(icon) {
  if (!icon) {
    console.error('No icon provided');
    showToast('কোনো আইকন নির্বাচন করা হয়নি।', 'warning');
    return;
  }
  
  customIcon = icon;
  const poster = document.getElementById('poster');
  const quoteEl = document.getElementById('quoteEl');
  
  if (!poster) {
    console.error('Poster element not found');
    showToast('পোস্টার পাওয়া যায়নি।', 'error');
    return;
  }
  
  if (!quoteEl) {
    console.error('Quote element not found');
    showToast('উদ্ধৃতি পাওয়া যায়নি।', 'error');
    return;
  }
  
  try {
    // Remove existing custom icon if any
    const existingIcon = poster.querySelector('.custom-icon');
    if (existingIcon) existingIcon.remove();

    // Remove design-specific icons to prevent duplicates
    const designIcons = poster.querySelectorAll('.top-icon, .fire-top, .leaf-icon, .diamond, .crown, .wave-icon, .rose-icon, .nature-icon, .sun-icon');
    designIcons.forEach(el => el.remove());

    // Add new icon above the quote text
    const iconEl = document.createElement('div');
    iconEl.className = 'custom-icon';
    iconEl.textContent = icon;
    
    // Position the icon above the quote element
    const quoteRect = quoteEl.getBoundingClientRect();
    const posterRect = poster.getBoundingClientRect();
    const relativeTop = quoteRect.top - posterRect.top - 80; // 80px above quote for better gap
    
    iconEl.style.cssText = `position: absolute; top: ${relativeTop}px; left: 50%; transform: translateX(-50%); font-size: 2.5rem; z-index: 10; user-select: text; cursor: text;`;
    poster.appendChild(iconEl);
    
    showToast('আইকন যোগ করা হয়েছে!', 'success');
  } catch(e) {
    console.error('Failed to add icon:', e);
    showToast('আইকন যোগ করতে সমস্যা হয়েছে।', 'error');
  }
}

window.removeIcon = function() {
  customIcon = null;
  const poster = document.getElementById('poster');
  if (poster) {
    const existingIcon = poster.querySelector('.custom-icon');
    if (existingIcon) existingIcon.remove();
    showToast('আইকন সরানো হয়েছে!', 'success');
  }
}

// Script loaded confirmation
console.log('script.js loaded - all functions are global and ready');
