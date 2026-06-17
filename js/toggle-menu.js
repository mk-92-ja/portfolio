/**
 * 高級旅館サイト ハンバーガーメニュー制御スクリプト
 */
 document.addEventListener('DOMContentLoaded', () => {
  // 1. 必要となる要素の取得
  const hamButton = document.querySelector('.bl_ham');
  const closeButton = document.querySelector('.btn_close');
  const siteMenu = document.querySelector('.site-menu');
  const navLinks = document.querySelectorAll('.nav-item a');
  const body = document.body;

  // 要素が存在しない場合の破綻を防ぐ（ガード節）
  if (!hamButton || !siteMenu) return;

  /**
   * メニューを開く処理
   */
  const openMenu = () => {
    siteMenu.classList.add('is-show');
    // アクセシビリティ（スクリーンリーダー等）への配慮
    hamButton.setAttribute('aria-expanded', 'true');
    
    // 【重要】背景スクロールの固定（iOS含む全ブラウザ対応）
    // 現在のスクロール位置を保持して固定するスマートな方法
    const scrollY = window.scrollY;
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.width = '100%';
  };

  /**
   * メニューを閉じる処理
   */
  const closeMenu = () => {
    siteMenu.classList.remove('is-show');
    hamButton.setAttribute('aria-expanded', 'false');

    // 背景スクロール固定の解除
    const scrollY = parseInt(body.style.top || '0', 10);
    body.style.position = '';
    body.style.top = '';
    body.style.width = '';
    
    // 元のスクロール位置に復元
    window.scrollTo(0, -scrollY);
  };

  // 2. イベントリスナーの設定
  // ハンバーガーボタンクリック時
  hamButton.addEventListener('click', (e) => {
    e.preventDefault();
    openMenu();
  });

  // 閉じるボタン（×）クリック時（存在する場合のみ）
  if (closeButton) {
    closeButton.addEventListener('click', (e) => {
      e.preventDefault();
      closeMenu();
    });
  }

  // 背景（ナビゲーション外の薄暗い部分）をクリックしても閉じるようにする仕様
  siteMenu.addEventListener('click', (e) => {
    // クリックされたのが .site-menu 自体（背景）の場合のみ閉じる
    if (e.target === siteMenu) {
      closeMenu();
    }
  });

  // メニュー内のリンク（ページ内リンクなど）をクリックしたら自動で閉じる
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });
});