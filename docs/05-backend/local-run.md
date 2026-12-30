# ローカル実行手順: 個人用 ToDo アプリ BE

## 参照元

- `package.json`
- `CLAUDE.md`
- `docs/04-api/openapi.yaml`
- `src/config.ts`
- `src/server.ts`

## 前提

- ランタイム: Node.js 24 以上（`package.json` の `engines.node` は `>=24`）と npm。TypeScript 5.9 を Node.js が型の除去で直接実行するため、追加のビルドは要らない
- 実行する場所: このリポジトリのクローンのルート。コマンドは bash（Git Bash など。`run-stage.sh` を実行する端末と同じ）で実行する

## 起動

| 手順 | コマンド |
|---|---|
| 依存を導入する | `npm ci` |
| 起動する | `npm start` |
| 止める | 起動した端末で Ctrl+C（SIGINT を受けて待ち受けとデータベースを閉じて終わる） |

- 待ち受けるポート: 設定値 `PORT`（既定値 `3000`）
- 基底の URL: `http://localhost:3000`

## API の呼び出し

BE を起動した端末とは別の端末で、クローンのルートから実行する。

- ヘルスチェック: `curl -s http://localhost:3000/health`。200 と `{"status":"ok"}` が返る

| API | 操作 | コマンド |
|---|---|---|
| API-1 | GET /todos | `curl -s http://localhost:3000/todos` |
| API-2 | POST /todos | `curl -s -X POST http://localhost:3000/todos -H "Content-Type: application/json" -d '{"todoTitle":"牛乳を買う"}'` |
| API-3 | PATCH /todos/{id} | `curl -s -X PATCH http://localhost:3000/todos/1 -H "Content-Type: application/json" -d '{"done":true}'` |
| API-4 | DELETE /todos/{id} | `curl -s -X DELETE http://localhost:3000/todos/1` |

- API-3 と API-4 のパスの `{id}` には、API-2 の応答の `id` の値を入れる（上の例は、作成したタスクの `id` が `1` のとき）

## 設定値

| 名前 | 用途 | 既定値 | 秘密情報 |
|---|---|---|---|
| `PORT` | 待ち受けるポート | `3000` | いいえ |
| `CORS_ORIGIN` | 要求を許可する送り元（カンマ区切りで複数） | `http://localhost:5173` | いいえ |
| `DATABASE_PATH` | データベースのファイル（`:memory:` はメモリ上で、停止すると消える） | `:memory:` | いいえ |

- 変え方: 起動のコマンドの前に `<名前>=<値>` を付ける（複数なら空白で区切って並べる。例: `PORT=3001 npm start`）

## 依存ミドルウェア

該当なし（依存の定義にミドルウェアが無い。永続化は Node.js 組み込みの `node:sqlite` で、外部のミドルウェアを要しない）
