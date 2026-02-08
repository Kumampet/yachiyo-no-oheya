// ページ読み込み時の処理
window.onload = function () {
    console.log('ページが読み込まれました');

    // フォーム送信の処理
    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            handleFormSubmit();
        });
    }

    // スムーズスクロール
    initSmoothScroll();
};

// アラート表示
function showAlert() {
    alert('ボタンがクリックされました！');
}

// フォーム送信処理
function handleFormSubmit() {
    var name = document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var message = document.getElementById('message').value;

    if (name && email && message) {
        alert('お問い合わせありがとうございます！\n\nお名前: ' + name + '\nメール: ' + email + '\nメッセージ: ' + message);

        // フォームをリセット
        document.getElementById('contactForm').reset();
    } else {
        alert('すべての項目を入力してください。');
    }
}

// スムーズスクロールの初期化
function initSmoothScroll() {
    var links = document.querySelectorAll('a[href^="#"]');

    for (var i = 0; i < links.length; i++) {
        links[i].addEventListener('click', function (e) {
            var href = this.getAttribute('href');

            if (href !== '#' && href.length > 1) {
                e.preventDefault();

                var target = document.querySelector(href);
                if (target) {
                    var offsetTop = target.offsetTop - 80; // ヘッダーの高さ分を調整
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    }
}

// シンプルなアニメーション関数
function fadeIn(element) {
    element.style.opacity = 0;
    element.style.display = 'block';

    var opacity = 0;
    var timer = setInterval(function () {
        if (opacity >= 1) {
            clearInterval(timer);
        }
        element.style.opacity = opacity;
        opacity += 0.1;
    }, 50);
}
