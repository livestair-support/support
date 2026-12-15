// 固定のひな形だけを端末のクリップボードに書き込む。
const button = document.querySelector('.copy');
const sample = document.getElementById('sample');
const result = document.getElementById('result');

if (navigator.clipboard?.writeText) {
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(sample.textContent);
      result.textContent = 'コピーしました。メモなどに貼り付けてお使いください。';
    } catch {
      result.textContent = 'コピーできませんでした。上のひな形を選択してコピーしてください。';
    }
  });
}
