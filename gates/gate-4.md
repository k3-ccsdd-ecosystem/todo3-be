# GATE-4: 契約承認

## 対象

| 成果物 | パス | コミット |
|---|---|---|
| 入力記録 | `docs/04-api/inputs.md` | c92f079b5b5ab191f00c4e5ad8ecb16763c2ff35 |
| データモデル概形 | `docs/04-api/data-model.md` | c92f079b5b5ab191f00c4e5ad8ecb16763c2ff35 |
| 認証方式・エラー規約 | `docs/04-api/auth-errors.md` | c92f079b5b5ab191f00c4e5ad8ecb16763c2ff35 |
| openapi.yaml | `docs/04-api/openapi.yaml` | c92f079b5b5ab191f00c4e5ad8ecb16763c2ff35 |
| 検証結果 | `docs/04-api/contract-check.md` | c92f079b5b5ab191f00c4e5ad8ecb16763c2ff35 |

## 機械チェック結果

- 実行日時: 2026-12-30T04:35:35.409Z
- ツール: gate-checker 0.1.0
- 結果: 合格
- 生データ: `gates/gate-4.result.json`

| 検査 | 結果 | 指摘 |
|---|---|---|
| 4-2 入力記録 | 合格 | なし |
| 4-3 データモデル概形 | 合格 | なし |
| 4-4 認証方式・エラー規約 | 合格 | なし |
| 4-5 openapi.yaml | 合格 | なし |
| 4-6 検証結果 | 合格 | なし |
| ID の形式 | 合格 | なし |
| ID の重複 | 合格 | なし |
| ID 参照の解決 | 合格 | なし |
| 全データ要求にエンティティ | 合格 | なし |
| 全エンティティがデータ要求に対応 | 合格 | なし |
| 全データ要求に API | 合格 | なし |
| 全データ要求が対応表にある | 合格 | なし |
| 対応表と openapi.yaml の一致 | 合格 | なし |

### AI レビューの所見

- 重大度: 中
  - 場所: `docs/04-api/openapi.yaml:76`（`/todos/{id}` の `parameters` の直後・`patch` の直前の `# 人の指示（#10）` のコメント）
  - 反する規則か入力か次の段階への影響: 段階 4 の書く範囲（stage-04.md の 4-5）と、契約の変更の依頼（#10）を取り込んだ出所の注記の付け方。注記が指す対象が行の位置から一意に読めない
  - 場所で確かめた事実: コメントは `parameters` ブロック（69〜75 行）の後、`patch`（API-3 `updateTodo`）の直前にある。Issue #10 の決定（API-3 に入力検証の `400` 応答を足す）を取り込んだ注記で、`patch` の `responses` に `400`（`#/components/schemas/Error` を参照、`message: 完了状態を指定してください`。105〜115 行）がある。コメントが `patch` 操作を指すのか `parameters` を指すのか、位置からは判別しにくい
- 重大度: 低
  - 場所: `docs/04-api/contract-check.md:15`（lint の警告の行）
  - 反する規則か入力か次の段階への影響: なし（stage-04.md の 4-6 と、テンプレートの lint の警告の要約の形式に沿うことの確認）
  - 場所で確かめた事実: 警告の行は `info-license 1 件（#/info）`、`no-server-example.com 1 件（#/servers/0/url）`、`operation-4xx-response 1 件（#/paths/~1todos/get/responses）` を規則名・場所・件数の形で要約している。`operation-4xx-response` は `GET /todos` に 4xx 応答が無いことを指すが、GET は取得のみで入力検証・対象の特定が無く、openapi.yaml の `GET /todos` の応答は 200 と 500 だけ（16〜35 行）で整合する。記載はテンプレートの形式に沿う

## 人の判定

- 判定: Go
- 判定者: kokko333
- 日付: 2026-12-30
- 条件: なし
- 理由: 機械チェックは合格。AI レビューの所見（重大度: 中）の注記の置き場は、4-5 の決まりどおり（足した操作のメソッドのキーの前の行）で、直す点としない。依頼の Issue #10 の決定（API-3 の 400 応答）が契約に入っている。判定者 kokko333 が 2026-12-30 に事前に承認した範囲の判定を、Claude のセッションが判定者に代わって渡した

## 引き渡し物

| 引き渡し物 | パス | 受け取る段階 |
|---|---|---|
| openapi.yaml | `docs/04-api/openapi.yaml` | 5-1 データフローとシーケンスの設計、5-5 API テスト、6-1 入力の固定 |
| データモデル概形 | `docs/04-api/data-model.md` | 5-1 データフローとシーケンスの設計、5-2 永続化の設計 |
