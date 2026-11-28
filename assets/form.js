/* メールフォームの送信(永鳥司法書士事務所サイト)。送り先はフォームの action(Google Apps Script の受け口)。
   白井とおるサポーターズのサイトのご意見フォームと同じ方式。外部のライブラリは使わない。 */
(function () {
  document.querySelectorAll('form.mailform').forEach(function (f) {
    var name = f.querySelector('[name=name]'), email = f.querySelector('[name=email]'),
        message = f.querySelector('[name=message]'), status = f.querySelector('.mf-status'),
        button = f.querySelector('button[type=submit]');
    function say(text, kind) { status.textContent = text; status.setAttribute('data-kind', kind || ''); }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (button.disabled) { return; }
      if (!name.value.trim()) { say('お名前をご記入ください', 'error'); name.focus(); return; }
      if (!email.value.trim()) { say('メールアドレスをご記入ください', 'error'); email.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { say('メールアドレスの形式をご確認ください', 'error'); email.focus(); return; }
      if (!message.value.trim()) { say('メッセージ本文をご記入ください', 'error'); message.focus(); return; }
      button.disabled = true;
      say('送信しています…', '');
      fetch(f.action, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(new FormData(f)) })
        .then(function () { f.reset(); say('送信しました。お問い合わせありがとうございます。', 'ok'); button.disabled = false; })
        .catch(function () { say('送信できませんでした。通信状況をご確認のうえ、もう一度お試しください。お急ぎの場合はお電話でご連絡ください。', 'error'); button.disabled = false; });
    });
  });
})();
