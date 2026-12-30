import type { DatabaseSync } from "node:sqlite";
import { Hono } from "hono";
import { errorBody } from "../errors.ts";
import { createTodo, deleteTodo, listTodos, updateTodo } from "../services/todo.ts";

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
    })
    .patch("/:id", async (c) => {
      const id = c.req.param("id");
      const body = await c.req.json().catch(() => undefined);
      const done = (body as { done?: unknown } | undefined)?.done;
      if (typeof done !== "boolean") {
        return c.json(errorBody("validation_error", "完了状態を指定してください"), 400);
      }
      const todo = updateTodo(db, id, done);
      if (todo === null) {
        return c.json(errorBody("not_found", "タスクが見つかりません"), 404);
      }
      return c.json(todo, 200);
    })
    .delete("/:id", (c) => {
      const id = c.req.param("id");
      const deleted = deleteTodo(db, id);
      if (!deleted) {
        return c.json(errorBody("not_found", "タスクが見つかりません"), 404);
      }
      return c.body(null, 204);
    });
}
