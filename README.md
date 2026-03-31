# 偉人の言葉クイズ

偉人たちの名言を学びながら4択クイズに挑戦できるWebアプリです。  
Next.js 14 (App Router) + TypeScript + Tailwind CSS + Zustand で構築しています。

## 機能

- カテゴリ別クイズ（努力・愛・人生・成功・哲学・すべてミックス）
- 10問4択形式・選択肢はランダムシャッフル
- 回答後に正誤アニメーション＋プロフィール表示
- スコア・ランク表示（結果画面）
- スコア履歴（ローカル保存）
- 名言一覧（カテゴリ・人物フィルター）
- お気に入り登録
- ダークモード対応

---

## セットアップ

```bash
# 依存パッケージのインストール
npm install

# 環境変数ファイルの準備（現時点では空欄のまま可）
cp .env.example .env.local
```

---

## 開発サーバーで確認

```bash
npm run dev
# ブラウザで http://localhost:3000 を開く
```

---

## 本番ビルドで確認

```bash
npm run build
npm run start
# ブラウザで http://localhost:3000 を開く
```

---

## 静的エクスポートで確認（任意）

```bash
npm run build
npx serve out
```

---

## Vercel へのデプロイ

### 方法1：Vercel CLI

```bash
# Vercel CLI のインストール
npm install -g vercel

# ログイン
vercel login

# デプロイ（初回）
vercel

# 本番デプロイ
vercel --prod
```

### 方法2：GitHub 連携による自動デプロイ（推奨）

1. [https://vercel.com](https://vercel.com) でアカウントを作成
2. GitHubリポジトリを作成し `git push`
3. Vercelダッシュボードで **「Add New Project」** をクリック
4. GitHubリポジトリを選択してインポート
5. フレームワークが **Next.js** に自動検出されることを確認して **Deploy**
6. デプロイ完了後、発行されたURLでアクセス可能

---

## 公開に必要な追加作業

### 1. 独自ドメインの設定（任意）

1. Vercel ダッシュボード → プロジェクト → **Settings** → **Domains**
2. 取得済みドメインを入力して **Add**
3. DNS レコードを設定（Vercelの指示に従う）

### 2. OGP・メタタグの設定

`app/layout.tsx` の `metadata` を編集してください：

```ts
export const metadata: Metadata = {
  title: '偉人の言葉クイズ',
  description: 'あなたの説明文をここに',
  openGraph: {
    title: '偉人の言葉クイズ',
    description: 'あなたの説明文をここに',
    url: 'https://your-domain.vercel.app',
    siteName: '偉人の言葉クイズ',
    images: [{ url: 'https://your-domain.vercel.app/og-image.png', width: 1200, height: 630 }],
    type: 'website',
  },
};
```

### 3. プライバシーポリシー

Google Analytics 等のアクセス解析ツールを追加する場合は、プライバシーポリシーページの作成が必要です。

プライバシーポリシーURL：（未設定）

---

## 技術スタック

| 項目 | 技術 |
|------|------|
| フレームワーク | Next.js 14 (App Router) |
| 言語 | TypeScript |
| スタイリング | Tailwind CSS |
| 状態管理 | Zustand |
| アニメーション | Framer Motion |
| テーマ切替 | next-themes |
| ローカル保存 | localStorage（スコア・お気に入りIDのみ） |

## セキュリティ

- CSP ヘッダーを `next.config.js` で設定済み
- `.env.local` は `.gitignore` に追加済み
- localStorage には個人情報・機密情報を一切保存しない
- 名言データは静的ファイルとして管理（外部からの動的入力なし）
