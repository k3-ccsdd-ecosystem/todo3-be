import type { DatabaseSync } from "node:sqlite";

/** ToDo エンティティ（ENT-1）。done は真偽値にそろえる */
export type Todo = {
  id: string;
  todoTitle: string;
  done: boolean;
};

/** todos テーブルの全行を読み取る。保存上の done（0 / 1）を真偽値にそろえて返す */
export function listTodos(db: DatabaseSync): Todo[] {
  const rows = db.prepare("SELECT id, todoTitle, done FROM todos").all();
  return rows.map((row) => ({
    id: String(row.id),
    todoTitle: String(row.todoTitle),
    done: row.done === 1,
  }));
}
