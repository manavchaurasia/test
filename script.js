const revealBtn = document.getElementById('revealBtn');
const shareBtn = document.getElementById('shareBtn');
const surprise = document.getElementById('surprise');
const yesBtn = document.querySelector('.yes-btn');
const noBtn = document.querySelector('.no-btn');
const taskMessage = document.getElementById('taskMessage');
const popupOverlay = document.getElementById('popupOverlay');
const popupPanel = document.querySelector('.popup-panel');
const popupClose = document.getElementById('popupClose');
const popupConfirm = document.getElementById('popupConfirm');
const popupTitle = document.getElementById('popupTitle');
const popupText = document.getElementById('popupText');
const toast = document.getElementById('toast');
let noButtonMoved = false;

function openPopup(title, text, buttonText = 'Feel it') {
  popupTitle.textContent = title;
  popupText.textContent = text;
  popupConfirm.textContent = buttonText;
  popupOverlay.classList.remove('hidden');
  popupOverlay.style.display = 'grid';
  popupOverlay.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  popupConfirm.focus();
}

function closePopup() {
  popupOverlay.classList.add('hidden');
  popupOverlay.style.display = 'none';
  popupOverlay.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove('hidden');
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 2000);
}

revealBtn.addEventListener('click', () => {
  surprise.classList.remove('hidden');
  openPopup(
    'A quiet note for you',
    surprise.querySelector('p').textContent,
    'Close'
  );
  revealBtn.textContent = 'You made my day';
  createHearts(24);
});

yesBtn.addEventListener('click', () => {
  taskMessage.textContent = 'That feels right. I’m glad you chose that.';
  noBtn.classList.remove('runaway');
  createHearts();
});

shareBtn.addEventListener('click', async () => {
  const shareUrl = window.location.href;

  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Happy Girlfriend Day',
        text: 'A sweet little page made just for today.',
        url: shareUrl,
      });
      shareBtn.textContent = 'Shared';
    } catch {
      shareBtn.textContent = 'Share cancelled';
    }
  } else if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(shareUrl);
      shareBtn.textContent = 'Link copied';
    } catch {
      shareBtn.textContent = 'Copy failed';
    }
  } else {
    shareBtn.textContent = 'Copy this link';
    window.prompt('Copy this link:', shareUrl);
  }

  setTimeout(() => {
    shareBtn.textContent = 'Share this page';
  }, 1800);
});

noBtn.addEventListener('click', () => {
  taskMessage.textContent = 'That’s alright — I’ll still keep the day gentle and kind.';
  noButtonMoved = true;
  moveNoButtonAway();
  openPopup(
    'A gentle pause',
    'No pressure. The warmth of this day is still here, waiting softly.',
    'Okay'
  );
});

noBtn.addEventListener('mouseenter', () => {
  if (noButtonMoved) {
    moveNoButtonAway();
  }
});

popupClose.addEventListener('click', closePopup);
popupConfirm.addEventListener('click', () => {
  closePopup();
  showToast('Soft sparkles are still here.');
});
popupPanel.addEventListener('click', (event) => {
  event.stopPropagation();
});
popupOverlay.addEventListener('click', (event) => {
  if (!popupPanel.contains(event.target)) {
    closePopup();
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !popupOverlay.classList.contains('hidden')) {
    closePopup();
  }
});

function moveNoButtonAway() {
  const rect = noBtn.getBoundingClientRect();
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const moveX = (Math.random() > 0.5 ? 1 : -1) * (80 + Math.random() * 120);
  const moveY = (Math.random() > 0.5 ? 1 : -1) * (40 + Math.random() * 90);

  let nextX = rect.left + moveX;
  let nextY = rect.top + moveY;

  nextX = Math.max(20, Math.min(viewportWidth - rect.width - 20, nextX));
  nextY = Math.max(20, Math.min(viewportHeight - rect.height - 20, nextY));

  noBtn.style.position = 'relative';
  noBtn.style.left = `${nextX - rect.left}px`;
  noBtn.style.top = `${nextY - rect.top}px`;
}

function createHearts() {
  const count = 18;
  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = '💖';
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.top = `${Math.random() * 70 + 15}%`;
    heart.style.animationDelay = `${Math.random() * 0.15}s`;
    heart.style.fontSize = `${0.9 + Math.random() * 0.8}rem`;
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 2600);
  }
}
