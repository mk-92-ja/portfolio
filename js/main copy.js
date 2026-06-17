document.addEventListener("DOMContentLoaded", function () {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // 画面に20%入ったらクラス付与
        entry.target.classList.add('is-inview');
        // 一度動いたら監視終了
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  // 監視対象をすべて取得
  const targets = document.querySelectorAll('.concept-content');
  targets.forEach(target => observer.observe(target));
});