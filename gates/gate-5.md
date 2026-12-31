# GATE-5: BE 完了

## 対象

| 成果物 | パス | コミット |
|---|---|---|
| シーケンス図・データフロー | `docs/05-backend/sequences.md` | 25fb45a2e3d9b7ffbf3b9b1b758eb1cde0c16efd |
| 永続化設計 | `docs/05-backend/persistence.md` | 25fb45a2e3d9b7ffbf3b9b1b758eb1cde0c16efd |
| API テスト結果 | `docs/05-backend/api-test-results.md` | 25fb45a2e3d9b7ffbf3b9b1b758eb1cde0c16efd |
| ローカル実行手順 | `docs/05-backend/local-run.md` | 25fb45a2e3d9b7ffbf3b9b1b758eb1cde0c16efd |
| 実行環境要件 | `docs/05-backend/runtime-requirements.md` | 25fb45a2e3d9b7ffbf3b9b1b758eb1cde0c16efd |

## 機械チェック結果

- 実行日時: 2026-12-31T10:43:31.829Z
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

- 重大度: 低
  - 場所: `docs/05-backend/persistence.md`:15-20（スキーマの表）
  - 反する規則か入力か次の段階への影響: テンプレート（`.ccsdd/templates/be/05-backend/persistence.md`）のスキーマの表の列構成。テンプレートに無い列を足している。体裁の範囲で、次の段階への影響は無い
  - 場所で確かめた事実: 成果物のスキーマの表は `| エンティティ | 保存先 | 項目 | 型 | 制約 | 説明 |` の 6 列で、テンプレートの 5 列（`エンティティ / 保存先 / 項目 / 型 / 制約`）に無い「説明」列を足している。「説明」列には `createdAt` の並べ替えキーの根拠（API-1 の並び順）を書いている。表の内容（項目・型・制約）は読み取れる
- 重大度: 低
  - 場所: `docs/05-backend/persistence.md`:17,20（`createdAt` の行）と `docs/04-api/data-model.md`:13（ENT-1 の属性）
  - 反する規則か入力か次の段階への影響: 書く範囲（`persistence.md` テンプレートの「書かないこと: データモデル概形に無い項目」）。永続化設計の項目とデータモデル概形の属性の整合
  - 場所で確かめた事実: 永続化設計のスキーマに `createdAt`（TEXT、ISO 8601）があるが、データモデル概形（`docs/04-api/data-model.md`）の ENT-1 の属性は `id`、`todoTitle`、`done` のみで `createdAt` が無い（`docs/04-api/` に `createdAt` のヒットは無い）。openapi.yaml の API-1 の 200 の説明に「タスクを作成した順」の並び順の要求があり、その並べ替えキーとして `createdAt` を足している。`createdAt` は Issue のコメントで OWNER が永続化設計に合わせる決定をした経緯があり、応答の本文（契約の `Todo`）には出さない内部列で、製品の振る舞いと次の段階（段階 6 接続・段階 7 引き渡し）には影響しない。データモデル概形との差が形式上残る

## 人の判定

- 判定: Go
- 判定者: kokko333
- 日付: 2026-12-31
- 条件: なし
- 理由: 再判定の契機は、依頼 https://github.com/k3-ccsdd-ecosystem/todo3-be/issues/25 （5-7 実行環境要件のランタイムの行を、稼働環境の起動の形に合わせる）。変わった成果物は 5-7 実行環境要件のランタイムの行と参照元だけで、コードと試験は変わっていない。機械チェックは合格。AI レビューの所見は重大度 低の 2 件（永続化設計の表の列と createdAt）で、前の判定と同じ内容で、次の段階への影響は無い。判定者 kokko333 が 2026-12-30 に事前に承認した範囲の判定を、Claude のセッションが判定者に代わって渡した

## 引き渡し物

| 引き渡し物 | パス | 受け取る段階 |
|---|---|---|
| 動く BE（実装済みコード） | `.` | 6-1 入力の固定 |
| ローカル実行手順 | `docs/05-backend/local-run.md` | 6-1 入力の固定 |
| 実行環境要件 | `docs/05-backend/runtime-requirements.md` | 段階 7 |
| シーケンス図・データフロー | `docs/05-backend/sequences.md` | 段階 7 |
