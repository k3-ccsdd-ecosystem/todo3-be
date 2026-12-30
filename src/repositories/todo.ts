import type { DatabaseSync } from "node:sqlite";

/** ToDo エンティティ（ENT-1）。done は真偽値にそろえる */
export type Todo = {
  id: string;
  todoTitle: string;
  done: boolean;
};

/**
 * todos テーブルの全行を、作成した順（createdAt の昇順、同じなら作成した順の rowid）で読み取る。
 * 保存上の done（0 / 1）を真偽値にそろえて返す。createdAt は応答に含めない
 */
export function listTodos(db: DatabaseSync): Todo[] {
  const rows = db
    .prepare("SELECT id, todoTitle, done FROM todos ORDER BY createdAt ASC, rowid ASC")
    .all();
  return rows.map((row) => ({
    id: String(row.id),
    todoTitle: String(row.todoTitle),
    done: row.done === 1,
  }));
}

/**
 * todos テーブルに 1 行を作成する。done は真偽値を 0 / 1 にして保存し、createdAt（作成日時）も保存する。
 * createdAt は応答に含めないため、作成したタスク（done は真偽値）だけを返す
 */
export function createTodo(db: DatabaseSync, todo: Todo, createdAt: string): Todo {
  db.prepare("INSERT INTO todos (id, todoTitle, done, createdAt) VALUES (?, ?, ?, ?)").run(
    todo.id,
    todo.todoTitle,
    todo.done ? 1 : 0,
    createdAt,
  );
  return todo;
}

/**
 * todos テーブルの対象の行の done を更新する。done は真偽値を 0 / 1 にして保存する。
 * 対象の行が無ければ null を、あれば更新後のタスク（done は真偽値）を返す
 */
export function updateTodo(db: DatabaseSync, id: string, done: boolean): Todo | null {
  const result = db.prepare("UPDATE todos SET done = ? WHERE id = ?").run(done ? 1 : 0, id);
  if (result.changes === 0) {
    return null;
  }
  const row = db.prepare("SELECT id, todoTitle, done FROM todos WHERE id = ?").get(id);
  if (row === undefined) {
    return null;
  }
  return {
    id: String(row.id),
    todoTitle: String(row.todoTitle),
    done: row.done === 1,
  };
}

/** todos テーブルの対象の行を削除する。対象の行が無ければ false を、削除できたら true を返す */
export function deleteTodo(db: DatabaseSync, id: string): boolean {
  const result = db.prepare("DELETE FROM todos WHERE id = ?").run(id);
  return result.changes !== 0;
}
