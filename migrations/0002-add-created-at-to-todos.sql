-- ENT-1（todos テーブル）に createdAt を足す。永続化設計のスキーマに従う。
-- createdAt は作成日時（ISO 8601 の TEXT、必須）。API-1 の一覧を、タスクを作成した順（古いものが先、新しいものが末尾）に読み出すための並べ替えのキー。
-- NOT NULL の列を既存のテーブルへ足すため、既定値（空文字）を置く。タスクの作成（createTodo）では、サーバが作成日時を設定して保存する。
ALTER TABLE todos ADD COLUMN createdAt TEXT NOT NULL DEFAULT '';
