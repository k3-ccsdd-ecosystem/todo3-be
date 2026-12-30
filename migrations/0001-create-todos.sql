-- ENT-1（todos テーブル）。永続化設計のスキーマに従う
CREATE TABLE todos (
  id TEXT PRIMARY KEY,
  todoTitle TEXT NOT NULL,
  done INTEGER NOT NULL
);
