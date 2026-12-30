import type { DatabaseSync } from "node:sqlite";
import { Hono } from "hono";
import { errorBody } from "../errors.ts";
import { createTodo, listTodos } from "../services/todo.ts";

/** /todos のルート */
export function createTodosRoutes(db: DatabaseSync) {
  return new Hono()
    .get("/", (c) => {
      const todos = listTodos(db);
      return c.json(todos, 200);
    })
    .post("/", async (c) => {
      const body = await c.req.json().catch(() => undefined);
      const todoTitle = (body as { todoTitle?: unknown } | undefined)?.todoTitle;
      if (typeof todoTitle !== "string" || todoTitle.length < 1) {
        return c.json(errorBody("validation_error", "タスク名を入力してください"), 400);
      }
      const todo = createTodo(db, todoTitle);
      return c.json(todo, 201);
    });
}
