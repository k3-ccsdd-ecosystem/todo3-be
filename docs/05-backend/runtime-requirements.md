# 実行環境要件: 個人用 ToDo アプリ

## 参照元

- `package.json`
- `src/config.ts`
- `src/server.ts`
- `src/db.ts`
- `docs/05-backend/persistence.md`

## 実行環境要件

| 項目 | 要件 | 根拠 |
|---|---|---|
| ランタイム | Node.js 24 以上。TypeScript を型の除去で直接実行し（`node src/server.ts` で起動）、追加のビルドを前提にしない。ES Modules で動かす | `package.json`（`engines.node` が `>=24`、`type` が `module`、`scripts.start` が `node src/server.ts`） |
| ミドルウェア | 外部のミドルウェアは不要。HTTP の待ち受けは `@hono/node-server`、永続化は Node.js 組み込みの `node:sqlite` を使い、別途のデータベースサーバを立てない | `package.json`（`dependencies` の `@hono/node-server`）、`src/server.ts`（`serve` で待ち受け）、`docs/05-backend/persistence.md`（保存方式が `node:sqlite`）、`src/db.ts`（`DatabaseSync` を使う） |
| 設定値・秘密情報 | 設定値は環境変数で受け取る。`PORT`（待ち受けるポート、既定 `3000`）、`CORS_ORIGIN`（許可する送り元、カンマ区切り、既定 `http://localhost:5173`）、`DATABASE_PATH`（データベースのファイル、既定 `:memory:`）。秘密情報は無い | `src/config.ts`（`loadConfig` が `PORT`・`CORS_ORIGIN`・`DATABASE_PATH` を読む） |
| データ管理 | データは SQLite に保存する。`DATABASE_PATH` が既定の `:memory:` のときはメモリ上で停止すると消え、ファイルにするときは `data/` の下に置く。スキーマは `migrations/` のファイル（`<4 桁の連番>-<名前>.sql`）で管理し、起動時に未適用のマイグレーションをファイル名の順に適用する | `docs/05-backend/persistence.md`（保存方式・保存先・マイグレーションの方針）、`src/db.ts`（`openDatabase` がファイルのディレクトリを作り、未適用のマイグレーションを適用する） |
