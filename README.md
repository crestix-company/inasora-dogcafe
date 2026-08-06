# 稲空 DogCafe 公式サイト

Cloudflare Pagesで公開できる静的サイトです。

## Cloudflare PagesへGit連携する場合

Cloudflareの「Workers & Pages」からこのGitHubリポジトリを接続し、次の内容を設定します。

- Production branch: `main`
- Framework preset: `None`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: 空欄（リポジトリ直下）

以後は`main`ブランチへプッシュすると自動で公開されます。

## ローカルから直接デプロイする場合

```sh
npm install
npx wrangler login
npm run deploy
```

初回のみCloudflareへのログインとPagesプロジェクトの確認が必要です。

## ローカル確認

```sh
npm install
npm run dev
```
