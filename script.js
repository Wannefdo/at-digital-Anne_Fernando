// Mobile overlay menu handling
const hamburger = document.getElementById('hamburger');
const overlay = document.getElementById('overlayMenu');
const overlayClose = document.getElementById('overlayClose');

function openOverlay(){
  overlay.style.display = 'flex';
  overlay.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}
function closeOverlay(){
  overlay.style.display = 'none';
  overlay.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', openOverlay);
overlayClose.addEventListener('click', closeOverlay);

// Close overlay when clicking a link inside
overlay.querySelectorAll('.overlay-link').forEach(a=>{
  a.addEventListener('click', () => {
    closeOverlay();
  });
});

// Accordion FAQ
document.querySelectorAll('.acc-item').forEach(item=>{
  const btn = item.querySelector('.acc-btn');
  const panel = item.querySelector('.acc-panel');
  const icon = item.querySelector('.acc-icon');

  btn.addEventListener('click', ()=>{
    const isOpen = panel.style.maxHeight && panel.style.maxHeight !== '0px';
    if(isOpen){
      // close
      panel.style.maxHeight = null;
      panel.style.paddingTop = '0';
      panel.style.paddingBottom = '0';
      icon.textContent = '+';
    } else {
      // close others (only one open at a time)
      document.querySelectorAll('.acc-panel').forEach(p=>{
        p.style.maxHeight = null;
        p.parentElement.querySelector('.acc-icon').textContent = '+';
      });

      // open this
      panel.style.paddingTop = '18px';
      panel.style.paddingBottom = '18px';
      panel.style.maxHeight = panel.scrollHeight + 30 + 'px';
      icon.textContent = '−';
    }
  });
});

// Accessible close with Escape key
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape'){
    closeOverlay();
  }
});
