document.addEventListener("DOMContentLoaded", function () {
  
  // 1. オプション設定（心地よいタイミングの調整）
  const options = {
    root: null, // ブラウザのビューポートを基準にする
    rootMargin: "0px 0px -10% 0px", // 画面の下端から10%内側に入った位置で発火（スマホ対応）
    threshold: 0.1 // 要素が10%見えたらトリガー
  };

  // 2. Observerの定義
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // 対象の要素にアニメーション開始クラスを付与
        entry.target.classList.add('is-inview');
        // 一度動いたら監視を終了（発火は1回きり）
        observer.unobserve(entry.target);
      }
    });
  }, options);

  // 3. 監視対象の取得と実行
  // HTML側でアニメーションさせたい要素すべてに「.js-fadein」を付与する設計
  const fadeElements = document.querySelectorAll('.concept-content, .feature-item, .news-item, .js-fadein');
  
  fadeElements.forEach(element => {
    observer.observe(element);
  });
});