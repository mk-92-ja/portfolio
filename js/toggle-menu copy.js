window.addEventListener("load", function () {
  const $button = document.querySelector(".bl_ham"); // MENUボタン
  const $closeBtn = document.querySelector(".btn_close"); // CLOSEボタン
  const $menu = document.querySelector(".site-menu"); // ナビゲーション全体

  // MENUボタンをクリックで開く
  $button.addEventListener("click", function () {
    $menu.classList.add("is-show");
    $button.classList.add("is-show");
  });

  // CLOSEボタンをクリックで閉じる
  $closeBtn.addEventListener("click", function () {
    $menu.classList.remove("is-show");
    $button.classList.remove("is-show");
  });
});
