import type { DatabaseSync } from "node:sqlite";
import { Hono } from "hono";
import { listTodos } from "../services/todo.ts";

/** /todos のルート */
export function createTodosRoutes(db: DatabaseSync) {
  return new Hono().get("/", (c) => {
    const todos = listTodos(db);
    return c.json(todos, 200);
  });
}
