// 灯箱：点击照片放大查看
document.addEventListener('DOMContentLoaded', () => {
  let lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = '<span class="close">&times;</span><img alt="大图">';
  document.body.appendChild(lb);
  const lbImg = lb.querySelector('img');
  const close = lb.querySelector('.close');

  document.querySelectorAll('.photo img').forEach(img => {
    img.addEventListener('click', () => {
      lbImg.src = img.src;
      lb.classList.add('open');
    });
  });
  const hide = () => lb.classList.remove('open');
  close.addEventListener('click', hide);
  lb.addEventListener('click', e => { if (e.target === lb) hide(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
});
