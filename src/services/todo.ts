import type { DatabaseSync } from "node:sqlite";
import { listTodos as listTodosFromRepository, type Todo } from "../repositories/todo.ts";

/** タスクの一覧を取得する（API-1 / SEQ-1） */
export function listTodos(db: DatabaseSync): Todo[] {
  return listTodosFromRepository(db);
}
