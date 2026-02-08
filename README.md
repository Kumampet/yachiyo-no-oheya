# レガシー静的サイトテンプレート

古いスタイルのHTML、CSS、JavaScriptを使用した静的サイトのテンプレートです。

## ファイル構成

```
.
├── index.html      # メインのHTMLファイル
├── styles.css      # スタイルシート
├── script.js       # JavaScriptファイル
└── README.md       # このファイル
```

## GitHub Pagesでの公開方法

### 1. リポジトリの作成とプッシュ

```bash
# Gitリポジトリの初期化
git init

# ファイルをステージング
git add .

# コミット
git commit -m "Initial commit"

# GitHubにリポジトリを作成後、リモートを追加
git remote add origin https://github.com/ユーザー名/リポジトリ名.git

# メインブランチにプッシュ
git branch -M main
git push -u origin main
```

### 2. GitHub Pagesの設定

1. GitHubリポジトリのページにアクセス
2. 「Settings」タブをクリック
3. 左側のメニューから「Pages」を選択
4. 「Source」セクションで「Deploy from a branch」を選択
5. 「Branch」で「main」を選択し、フォルダは「/ (root)」を選択
6. 「Save」をクリック

### 3. サイトへのアクセス

設定後、数分で以下のURLでサイトにアクセスできます：

```
https://ユーザー名.github.io/リポジトリ名/
```

## カスタマイズ方法

- **HTMLの編集**: `index.html`を編集してコンテンツを変更
- **スタイルの変更**: `styles.css`を編集してデザインを変更
- **機能の追加**: `script.js`を編集してJavaScript機能を追加

## ブラウザ対応

- Internet Explorer 11以上
- Chrome（最新版）
- Firefox（最新版）
- Safari（最新版）
- Edge（最新版）

## ライセンス

このテンプレートは自由に使用・改変できます。
