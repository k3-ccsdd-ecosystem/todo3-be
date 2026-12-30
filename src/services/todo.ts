import { randomUUID } from "node:crypto";
import type { DatabaseSync } from "node:sqlite";
import {
  createTodo as createTodoInRepository,
  deleteTodo as deleteTodoInRepository,
  listTodos as listTodosFromRepository,
  type Todo,
  updateTodo as updateTodoInRepository,
} from "../repositories/todo.ts";

/** タスクの一覧を取得する（API-1 / SEQ-1） */
export function listTodos(db: DatabaseSync): Todo[] {
  return listTodosFromRepository(db);
}

/**
 * タスクを作成する（API-2 / SEQ-2）。id を生成し、done は未完了（false）で作る。
 * createdAt（作成日時。ISO 8601）を設定して保存する（応答の本文には含めない）
 */
export function createTodo(db: DatabaseSync, todoTitle: string): Todo {
  const todo: Todo = { id: randomUUID(), todoTitle, done: false };
  return createTodoInRepository(db, todo, new Date().toISOString());
}

/** タスクの完了状態を更新する（API-3 / SEQ-3）。対象が無ければ null を返す */
export function updateTodo(db: DatabaseSync, id: string, done: boolean): Todo | null {
  return updateTodoInRepository(db, id, done);
}

/** タスクを削除する（API-4 / SEQ-4）。対象が無ければ false を、削除できたら true を返す */
export function deleteTodo(db: DatabaseSync, id: string): boolean {
  return deleteTodoInRepository(db, id);
}
