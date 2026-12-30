# 永続化設計: 個人用 ToDo アプリ

## 参照元

- `docs/04-api/data-model.md`
- `docs/05-backend/sequences.md`
- `CLAUDE.md`

## 保存方式

SQLite（`node:sqlite` の `DatabaseSync`）。保存先は設定値 `DATABASE_PATH` のファイルで、既定の `:memory:` はメモリ上（停止すると消える）。ファイルにするときは `data/` の下に置く。

## スキーマ

| エンティティ | 保存先 | 項目 | 型 | 制約 |
|---|---|---|---|---|
| ENT-1 | `todos` テーブル | id | TEXT | 主キー / 必須 |
| ENT-1 | `todos` テーブル | todoTitle | TEXT | 必須 |
| ENT-1 | `todos` テーブル | done | INTEGER | 必須 |

- `id` は、サーバが、タスクの作成の時に、UUID（バージョン 4）の文字列を振る。
- `done` は真偽値のため INTEGER（0 / 1）で保存する。

## マイグレーションの方針

スキーマの変更は、`migrations/` に新しいファイル（`<4 桁の連番>-<名前>.sql`）を足して行い、適用済みのファイルは変えない。起動時に `openDatabase`（`src/db.ts`）が、未適用のマイグレーションをファイル名の順に適用する。
