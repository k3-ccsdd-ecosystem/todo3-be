# シーケンス図・データフロー: 個人用 ToDo アプリ

## 参照元

- `docs/04-api/openapi.yaml`
- `docs/04-api/data-model.md`
- `docs/04-api/auth-errors.md`

## シーケンス

### SEQ-1: タスクの一覧の取得

- API: API-1

```mermaid
sequenceDiagram
    actor クライアント
    participant ルート
    participant サービス
    participant リポジトリ
    participant データベース

    クライアント->>ルート: GET /todos
    ルート->>サービス: listTodos()
    サービス->>リポジトリ: タスクの一覧を取得
    リポジトリ->>データベース: タスクの行を読み取り
    データベース-->>リポジトリ: タスクの行
    リポジトリ-->>サービス: タスクの一覧
    サービス-->>ルート: タスクの一覧
    ルート-->>クライアント: 200 タスクの一覧
```

データフロー:

| エンティティ | 操作 |
|---|---|
| ENT-1 | 読み取り |

### SEQ-2: タスクの作成

- API: API-2

```mermaid
sequenceDiagram
    actor クライアント
    participant ルート
    participant サービス
    participant リポジトリ
    participant データベース

    クライアント->>ルート: POST /todos（todoTitle）
    ルート->>ルート: 入力検証（todoTitle が必須で 1 文字以上）
    alt 入力検証の違反
        ルート-->>クライアント: 400 入力検証の違反
    else 入力が妥当
        ルート->>サービス: createTodo(todoTitle)
        サービス->>リポジトリ: タスクを作成
        リポジトリ->>データベース: タスクの行を作成
        データベース-->>リポジトリ: 作成したタスクの行
        リポジトリ-->>サービス: タスク
        サービス-->>ルート: タスク
        ルート-->>クライアント: 201 作成したタスク
    end
```

データフロー:

| エンティティ | 操作 |
|---|---|
| ENT-1 | 作成 |

### SEQ-3: タスクの完了状態の更新

- API: API-3

```mermaid
sequenceDiagram
    actor クライアント
    participant ルート
    participant サービス
    participant リポジトリ
    participant データベース

    クライアント->>ルート: PATCH /todos/{id}（done）
    ルート->>ルート: 入力検証（done が必須）
    ルート->>サービス: updateTodo(id, done)
    サービス->>リポジトリ: タスクの完了状態を更新
    リポジトリ->>データベース: 対象の行を更新
    alt 対象が無い
        データベース-->>リポジトリ: 対象なし
        リポジトリ-->>サービス: 対象なし
        サービス-->>ルート: 対象なし
        ルート-->>クライアント: 404 対象が無い
    else 対象がある
        データベース-->>リポジトリ: 更新したタスクの行
        リポジトリ-->>サービス: タスク
        サービス-->>ルート: タスク
        ルート-->>クライアント: 200 更新したタスク
    end
```

データフロー:

| エンティティ | 操作 |
|---|---|
| ENT-1 | 更新 |

### SEQ-4: タスクの削除

- API: API-4

```mermaid
sequenceDiagram
    actor クライアント
    participant ルート
    participant サービス
    participant リポジトリ
    participant データベース

    クライアント->>ルート: DELETE /todos/{id}
    ルート->>サービス: deleteTodo(id)
    サービス->>リポジトリ: タスクを削除
    リポジトリ->>データベース: 対象の行を削除
    alt 対象が無い
        データベース-->>リポジトリ: 対象なし
        リポジトリ-->>サービス: 対象なし
        サービス-->>ルート: 対象なし
        ルート-->>クライアント: 404 対象が無い
    else 対象がある
        データベース-->>リポジトリ: 削除の完了
        リポジトリ-->>サービス: 削除の完了
        サービス-->>ルート: 削除の完了
        ルート-->>クライアント: 204 削除の完了
    end
```

データフロー:

| エンティティ | 操作 |
|---|---|
| ENT-1 | 削除 |
