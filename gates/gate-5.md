# GATE-5: BE 完了

## 対象

| 成果物 | パス | コミット |
|---|---|---|
| シーケンス図・データフロー | `docs/05-backend/sequences.md` | 4d375002d89ff1731064154a50d728c701292a13 |
| 永続化設計 | `docs/05-backend/persistence.md` | 4d375002d89ff1731064154a50d728c701292a13 |
| API テスト結果 | `docs/05-backend/api-test-results.md` | 4d375002d89ff1731064154a50d728c701292a13 |
| ローカル実行手順 | `docs/05-backend/local-run.md` | 4d375002d89ff1731064154a50d728c701292a13 |
| 実行環境要件 | `docs/05-backend/runtime-requirements.md` | 4d375002d89ff1731064154a50d728c701292a13 |

## 機械チェック結果

- 実行日時: 2026-12-30T05:03:46.009Z
- ツール: gate-checker 0.1.0
- 結果: 合格
- 生データ: `gates/gate-5.result.json`

| 検査 | 結果 | 指摘 |
|---|---|---|
| 4-2 入力記録 | 合格 | なし |
| 5-1 シーケンス図・データフロー | 合格 | なし |
| 5-2 永続化設計 | 合格 | なし |
| 5-5 API テスト結果 | 合格 | なし |
| 5-6 ローカル実行手順 | 合格 | なし |
| 5-7 実行環境要件 | 合格 | なし |
| ID の形式 | 合格 | なし |
| ID の重複 | 合格 | なし |
| ID 参照の解決 | 合格 | なし |
| 全 API にシーケンス | 合格 | なし |
| 全シーケンスが API を参照 | 合格 | なし |
| 全エンティティを読み書き | 合格 | なし |
| 全エンティティにスキーマ | 合格 | なし |
| 全 API に試験の結果 | 合格 | なし |
| 全 API に呼び出しの例 | 合格 | なし |

### AI レビューの所見

- 重大度: 中
  - 場所: `src/app.ts`:19, 23（`app.notFound` と `app.onError`）と `docs/04-api/openapi.yaml`:193, 204（`NotFound`・`UnexpectedError` の例の `code`）
  - 反する規則か入力か次の段階への影響: 構成規約 3（「応答のステータスとスキーマは openapi.yaml に合わせる」）と、操作をまたぐ処理のエラー応答の `code` の値。製品が返す `code` が openapi.yaml の例と食い違い、同じ 404 でも値が割れる
  - 場所で確かめた事実: `app.ts`:19 の `app.notFound` は `errorBody("NOT_FOUND", …)`、:23 の `app.onError` は `errorBody("INTERNAL_ERROR", …)` と大文字の `code` を返す。一方 openapi.yaml の `NotFound` の例（:193）は `code: not_found`、`UnexpectedError` の例（:204）は `code: internal_error` と小文字。さらに同じ 404 でも `routes/todos.ts`:31, 39 の「対象が無い」は `errorBody("not_found", …)`（小文字）で、`app.notFound`（未定義経路）とで 404 の `code` が `not_found` と `NOT_FOUND` に割れている。エラー規約（`docs/04-api/auth-errors.md`:18）の「形式」は `code`（文字列）・`message`（文字列）で、大文字小文字は決めていない。openapi.yaml の例に `enum` 制約が無く `test/contract.ts` はスキーマ（`code: string`）だけ照合するため、現状でも `npm test` と `npm run contract` は合格する
- 重大度: 低
  - 場所: `docs/05-backend/persistence.md`:17（スキーマ表の `id` の説明）
  - 反する規則か入力か次の段階への影響: 書く範囲（`documents.md` の「入力に無い事項を足さない」）。`id` の採番方式の断定は入力に根拠が無い
  - 場所で確かめた事実: スキーマ表の `id` の説明に「サーバが、タスクの作成の時に、UUID（バージョン 4）の文字列を振る」とある。openapi.yaml の `Todo` の `id` は `type: string` で形式の指定が無く、データモデル概形（`docs/04-api/data-model.md`）も識別子・必須のみで UUID の指定は無い。UUID v4 はこの段階のコード（`src/services/todo.ts` の `randomUUID`）で決めた実装詳細で、製品の振る舞いには影響しない

## 人の判定

- 判定: 条件付き Go
- 判定者: kokko333
- 日付: 2026-12-30
- 条件: 操作をまたぐエラーの応答の code（src/app.ts の NOT_FOUND と INTERNAL_ERROR）を、openapi.yaml の例の表記（not_found と internal_error）にそろえる。Issue: https://github.com/k3-ccsdd-ecosystem/todo3-be/issues/15
- 理由: 機械チェックは合格、AI レビューの直す点（重大度: 中）を、既にある Issue を条件にして残す。重大度: 低の所見（永続化設計の id の説明）は、依頼の Issue #8 の所有者の決定を入れた行で、直す点としない。判定者 kokko333 が 2026-12-30 に事前に承認した範囲の判定を、Claude のセッションが判定者に代わって渡した

## 引き渡し物

| 引き渡し物 | パス | 受け取る段階 |
|---|---|---|
| 動く BE（実装済みコード） | `.` | 6-1 入力の固定 |
| ローカル実行手順 | `docs/05-backend/local-run.md` | 6-1 入力の固定 |
| 実行環境要件 | `docs/05-backend/runtime-requirements.md` | 段階 7 |
| シーケンス図・データフロー | `docs/05-backend/sequences.md` | 段階 7 |
