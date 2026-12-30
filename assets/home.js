const descriptions = {
  okosumaho: [
    'スマホと一緒に、顔を上げよう。持ち方に合わせてキャラクターが動きます。',
    'スマホを立てると、寝ていたキャラクターが起き上がります。',
    '「はじめる」を押し、少し静止してからスマホを立てて傾きをチェック。',
    'スマホを起こして、自分も起きる。顔を上げるきっかけに。'
  ],
  tend: [
    '今週と来週のお手入れ予定を一覧で確認できます。',
    'お手入れを追加。お風呂の掃除など、項目ごとに間隔を選べます。',
    '終わった項目にチェックを入れると、次の予定が自動で決まります。',
    '週に一度のお知らせ。通知の曜日と時刻を設定できます。'
  ],
  bleed: [
    'スマホを使った時間が「モナ・リザ」の上に小さな跡として残ります。',
    '「真珠の耳飾りの少女」の上に、曜日と時刻ごとの跡が見えます。',
    '「夜のカフェテラス」に月曜から日曜の一週間の時間が積み重なります。',
    '週が変わると次の名画へ。「神奈川沖浪裏」にも利用時間の跡が残ります。'
  ],
  musclepaint: [
    '筋肉図の胸をタップして記録。鍛えた肩や脚にも色がつきます。',
    '重さや回数の入力は不要。タップするたびに胸の色が濃くなります。',
    '部位別のヒートマップで、いつ、どこを鍛えたかを色で振り返れます。',
    '脚を鍛えた日の記録に「スクワット。今日はゆっくり。」とメモを添えた画面です。'
  ]
};

const gallery = document.querySelector('dialog');
const slides = gallery.querySelector('.slides');
const pager = gallery.querySelector('.pager');
function markCurrent() {
  if (!gallery.open) return;
  const step = slides.children[1].offsetLeft - slides.children[0].offsetLeft;
  const current = Math.round(slides.scrollLeft / step);
  Array.from(pager.children).forEach((button, i) => {
    button.setAttribute('aria-current', String(i === current));
  });
}
function showGallery(app) {
  const name = app.querySelector('h3').textContent;
  const subtitle = { tend: 'Tend', bleed: 'Bleed', musclepaint: 'MusclePaint' }[app.id];
  gallery.querySelector('h2').textContent = subtitle ? name + ' / ' + subtitle : name;
  gallery.querySelector('.stores').replaceWith(app.querySelector('.stores').cloneNode(true));
  slides.replaceChildren();
  pager.replaceChildren();
  descriptions[app.id].forEach((text, i) => {
    const image = new Image(640, 1138);
    image.alt = text;
    image.src = './assets/apps/' + app.id + '-' + (i + 1) + '.webp';
    slides.append(image);
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', (i + 1) + '枚目を表示');
    button.addEventListener('click', () => {
      slides.scrollLeft = image.offsetLeft - slides.firstElementChild.offsetLeft;
    });
    pager.append(button);
  });
  gallery.showModal();
  gallery.scrollTop = 0;
  slides.scrollLeft = 0;
  markCurrent();
}
if (typeof gallery.showModal === 'function') {
  document.querySelectorAll('.more').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => showGallery(button.closest('article')));
  });
  gallery.querySelector('.close').addEventListener('click', () => gallery.close());
  gallery.addEventListener('click', event => {
    if (event.target !== gallery) return;
    const rect = gallery.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) gallery.close();
  });
  window.addEventListener('resize', markCurrent);
  slides.addEventListener('scroll', markCurrent, { passive: true });
}

const copy = document.querySelector('.copy');
if (navigator.clipboard?.writeText) {
  const status = document.querySelector('.address [role="status"]');
  let timer;
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector('.address a').textContent);
      status.textContent = 'メールアドレスをコピーしました';
    } catch {
      status.textContent = 'メールアドレスを選択してコピーしてください';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { status.textContent = ''; }, 3500);
  });
}
