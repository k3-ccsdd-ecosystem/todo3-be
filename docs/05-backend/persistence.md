# 永続化設計: 個人用 ToDo アプリ

## 参照元

- `docs/04-api/data-model.md`
- `docs/05-backend/sequences.md`
- `CLAUDE.md`

## 保存方式

SQLite（`node:sqlite` の `DatabaseSync`）。保存先は設定値 `DATABASE_PATH` のファイルで、既定の `:memory:` はメモリ上（停止すると消える）。ファイルにするときは `data/` の下に置く。

## スキーマ

| エンティティ | 保存先 | 項目 | 型 | 制約 | 説明 |
|---|---|---|---|---|---|
| ENT-1 タスク | `todos` テーブル | id | TEXT | 主キー、必須 | サーバが、タスクの作成の時に、UUID（バージョン 4）の文字列を振る |
| ENT-1 タスク | `todos` テーブル | todoTitle | TEXT | 必須 | — |
| ENT-1 タスク | `todos` テーブル | done | INTEGER（0 / 1） | 必須 | — |
| ENT-1 タスク | `todos` テーブル | createdAt | TEXT（ISO 8601） | 必須 | サーバが、タスクの作成の時に設定する作成日時。API-1 の一覧を、タスクを作成した順（古いものが先、新しいものが末尾）に読み出すための並べ替えのキー |

## マイグレーションの方針

スキーマの変更は、`migrations/` に新しいファイル（`<4 桁の連番>-<名前>.sql`）を足して行い、適用済みのファイルは変えない。起動時に `openDatabase`（`src/db.ts`）が、未適用のマイグレーションをファイル名の順に適用する。
