# BookShare 読書記事共有アプリ

## 概要
- 読書記事を投稿・閲覧・検索できるWEBアプリです
- AI時代のWEBエンジニア入門者が、WEBアプリ開発で学んだ設計・実装・公開の一連のプロセスをAIを活用して設計・構築しました。

## デモURL
-公開サイト:[https://frontend-my-app-green.vercel.app/](https://frontend-my-app-green.vercel.app/)
  *(※ バックエンドに Render の無料プランを使用しているため、初回アクセス時はデータの読み込みに30秒〜1分ほどかかる場合があります)*

## 技術スタック

| 技術 | 選定理由 |
| React | コンポーネント単位でUIを管理し、Atomic Designに沿って再利用性を高めるため |
| Vite | 高速な開発サーバーとビルド環境を整え、開発効率を上げるため |
| Tailwind CSS / Typography | ユーティリティクラスで素早くUIを整え、Markdown記事を可読性高く装飾するため |
| React Router | SPA（シングルページアプリケーション）として一覧・詳細・作成・編集画面を自然に遷移させるため |
| react-markdown | 読書記事をMarkdown形式で記述でき、入力中のリアルタイムプレビューを実現するため |
| json-server | バックエンドの構築コストを抑え、REST API（CRUD）とフロントエンドの連携設計に集中するため |
| Vercel / Render | フロントエンドをVercel、APIサーバー（json-server）をRenderに分離して本番公開するため |

## 工夫したポイント

- **Atomic Design に基づくコンポーネント設計**  
  UIを `atoms`（ボタン・入力欄・Markdown表示など）から `molecules`、`organisms`、`templates`（`Layout.jsx`）、`pages` の5階層に整理し、全ページ共通ヘッダーの統一と部品の再利用性・保守性を高めました。
- **カスタムフック（`useSearch`）への検索ロジック分離**  
  タイトル・本文を対象としたリアルタイム検索処理を `useSearch.js` に切り出し、`useMemo` を使って検索ワードまたは記事一覧が変化したときのみ再計算するよう最適化しました。
- **Context API（`AuthContext`）によるグローバルなログイン状態管理**  
  Prop Drilling（バケツリレー）を避けて全画面でログイン状態を共有し、`sessionStorage` を併用することでページ更新時にもログイン状態が維持されるようにしました。
- **環境変数（`VITE_API_URL`）による接続先の切り替えとフォールバック設計**  
  ローカル開発時（`http://localhost:3000`）と本番公開時（Render）のAPI URLを環境変数で切り替えられるようにし、API未接続時でもダミーデータおよび `localStorage` で画面確認ができる安全設計にしました。
- **入力体験と公開時のセキュリティ配慮**  
  入力フォームに `translate="no"` や自動補完制御を入れてブラウザの勝手な翻訳による入力崩れを防ぎ、`.gitignore` に `.env` を明記して設定情報の誤公開を防止しました。

## ローカルでの起動手順

### 1. 前提環境
- Node.js（v18以上推奨）
- npm
- Git

### 2. ソースコードの取得とフォルダ移動（Clone）
```bash
git clone [https://github.com/mcafeizumi-del/frontend-my-app.git](https://github.com/mcafeizumi-del/frontend-my-app.git)
cd frontend-my-app/TechShare/tech-share-app
```

### 3. 依存パッケージのインストール（Install）
```bash
npm install
```

### 4. 環境変数の設定（Environment Variables）
`.gitignore` で除外されているため、プロジェクト直下（`TechShare/tech-share-app/.env`）に `.env` ファイルを新規作成し、以下を記述してください。
```env
VITE_API_URL=http://localhost:3000
```

### 5. バックエンドサーバーの起動（Backend）
ターミナルを1つ開き、`json-server` を起動します。
```bash
npm run server
```

### 6. フロントエンドサーバーの起動（Frontend）
別のターミナルを開き、Vite 開発サーバーを起動します（※`concurrently` を導入している場合は `npm start` で両方同時起動も可能です）。
```bash
npm run dev
```

### 7. アクセス・動作確認URL（Access）
- アプリ画面：[http://localhost:5173](http://localhost:5173)
- APIデータ確認：[http://localhost:3000/articles](http://localhost:3000/articles)

### 8. 操作・仕様（簡易ログイン）
- 画面右上の **「ログイン」** ボタンを押すと簡易ログイン（`Book Taro`）状態になり、記事の新規投稿、および自身が投稿した記事の編集・削除が可能になります。
