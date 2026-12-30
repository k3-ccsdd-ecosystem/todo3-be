import { describe, expect, it } from "vitest";
import { openDatabase } from "../db.ts";
import { createTodo, deleteTodo, listTodos, updateTodo } from "./todo.ts";

describe("listTodos（サービス）", () => {
  it("保存したタスクの一覧を done を真偽値にそろえて返す", () => {
    const db = openDatabase(":memory:");
    db.prepare("INSERT INTO todos (id, todoTitle, done, createdAt) VALUES (?, ?, ?, ?)").run(
      "1",
      "牛乳を買う",
      1,
      "2026-01-01T00:00:00.000Z",
    );
    expect(listTodos(db)).toEqual([{ id: "1", todoTitle: "牛乳を買う", done: true }]);
  });

  it("2 件以上を作成した後は、作成した順（古いものが先、新しいものが末尾）で返す", () => {
    const db = openDatabase(":memory:");
    const first = createTodo(db, "牛乳を買う");
    const second = createTodo(db, "部屋を掃除する");
    const third = createTodo(db, "本を読む");
    expect(listTodos(db).map((todo) => todo.id)).toEqual([first.id, second.id, third.id]);
  });
});

describe("createTodo（サービス）", () => {
  it("id を生成し、done を未完了（false）で作成して保存する", () => {
    const db = openDatabase(":memory:");
    const todo = createTodo(db, "牛乳を買う");
    expect(todo.todoTitle).toBe("牛乳を買う");
    expect(todo.done).toBe(false);
    expect(typeof todo.id).toBe("string");
    expect(todo.id.length).toBeGreaterThan(0);
    expect(listTodos(db)).toEqual([todo]);
  });

  it("作成するたびに別の id を振る", () => {
    const db = openDatabase(":memory:");
    const first = createTodo(db, "牛乳を買う");
    const second = createTodo(db, "部屋を掃除する");
    expect(first.id).not.toBe(second.id);
  });
});

describe("updateTodo（サービス）", () => {
  it("対象のタスクの done を更新し、更新後のタスクを返す", () => {
    const db = openDatabase(":memory:");
    const created = createTodo(db, "牛乳を買う");
    const updated = updateTodo(db, created.id, true);
    expect(updated).toEqual({ id: created.id, todoTitle: "牛乳を買う", done: true });
    expect(listTodos(db)).toEqual([{ id: created.id, todoTitle: "牛乳を買う", done: true }]);
  });

  it("対象が無ければ null を返す", () => {
    const db = openDatabase(":memory:");
    expect(updateTodo(db, "missing", true)).toBeNull();
  });
});

describe("deleteTodo（サービス）", () => {
  it("対象のタスクを削除し、true を返す", () => {
    const db = openDatabase(":memory:");
    const created = createTodo(db, "牛乳を買う");
    expect(deleteTodo(db, created.id)).toBe(true);
    expect(listTodos(db)).toEqual([]);
  });

  it("対象が無ければ false を返す", () => {
    const db = openDatabase(":memory:");
    expect(deleteTodo(db, "missing")).toBe(false);
  });
});
