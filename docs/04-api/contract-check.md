# 検証結果: 個人用 ToDo アプリ

## 参照元

- `docs/04-api/openapi.yaml`
- `docs/04-api/inputs.md`
- （入力）3-9 データ要求一覧

## lint

- lint のコマンド: redocly lint --format=json docs/04-api/openapi.yaml
- lint の結果: 合格
- 対象コミット: 949fd9a27ab8f1c4ec67c4c3739be5229b99d014
- lint の指摘: なし
- lint の警告: info-license 1 件（#/info）、no-server-example.com 1 件（#/servers/0/url）、operation-4xx-response 1 件（#/paths/~1todos/get/responses）

## モックサーバ

- モックサーバのコマンド: npm run contract（@scalar/mock-server で docs/04-api/openapi.yaml を空いているポートで起動し、GET /openapi.json の応答を確かめる）
- モックサーバの結果: 合格
- モックサーバの指摘: なし

## 画面と API の対応

| データ要求 | 画面 | API |
|---|---|---|
| DRQ-1 | SCR-1 | API-1 |
| DRQ-2 | SCR-1 | API-2 |
| DRQ-3 | SCR-1 | API-3 |
| DRQ-4 | SCR-1 | API-4 |
