const revealBtn = document.getElementById('revealBtn');
const shareBtn = document.getElementById('shareBtn');
const surprise = document.getElementById('surprise');
const yesBtn = document.querySelector('.yes-btn');
const noBtn = document.querySelector('.no-btn');
const taskMessage = document.getElementById('taskMessage');
let noButtonMoved = false;

revealBtn.addEventListener('click', () => {
  surprise.classList.toggle('hidden');
  revealBtn.textContent = surprise.classList.contains('hidden')
    ? 'Open a tiny surprise'
    : 'You made my day';

  createHearts();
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
});

noBtn.addEventListener('mouseenter', () => {
  if (noButtonMoved) {
    moveNoButtonAway();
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
