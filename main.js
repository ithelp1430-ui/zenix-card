document.addEventListener('DOMContentLoaded', () => {
  const shareBtn = document.getElementById('shareBtn');
  const toast = document.getElementById('toast');

  // Stagger entry animations for contact items dynamically
  const contactItems = document.querySelectorAll('.contact-stack .contact-item');
  contactItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(15px)';
    item.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    
    setTimeout(() => {
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
    }, 150 + index * 80);
  });

  // Handle sharing logic
  shareBtn.addEventListener('click', async () => {
    const shareData = {
      title: 'Zenix IT Solutions',
      text: 'Connect with Zenix IT Solutions. Scan or visit the link to save contact details.',
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Error sharing:', err);
          fallbackCopyToClipboard();
        }
      }
    } else {
      fallbackCopyToClipboard();
    }
  });

  function fallbackCopyToClipboard() {
    const url = window.location.href;
    navigator.clipboard.writeText(url)
      .then(() => {
        showToast('Link copied to clipboard!');
      })
      .catch(err => {
        console.error('Failed to copy link:', err);
        showToast('Failed to copy link. Copy manually.');
      });
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }
});
