import { beforeEach, describe, expect, it, vi } from "vitest";

// newrelic（APM エージェント）はモックして、ミドルウェアが付けた名前だけを確かめる。
// ライセンスキーが無い環境でも試験が合格するように、本体を読み込まない。
vi.mock("newrelic", () => ({
  default: { setTransactionName: vi.fn() },
}));

import newrelic from "newrelic";
import { createApp } from "./app.ts";
import { openDatabase } from "./db.ts";

const setTransactionName = vi.mocked(newrelic.setTransactionName);

beforeEach(() => {
  setTransactionName.mockClear();
});

describe("トランザクション名のミドルウェア", () => {
  it("GET /todos を、ルートのパターンとメソッドで名付ける", async () => {
    const app = createApp({ db: openDatabase(":memory:"), corsOrigins: [] });
    await app.request("/todos");
    expect(setTransactionName).toHaveBeenCalledWith("GET /todos");
  });

  it("GET /health を、ルートのパターンとメソッドで名付ける", async () => {
    const app = createApp({ db: openDatabase(":memory:"), corsOrigins: [] });
    await app.request("/health");
    expect(setTransactionName).toHaveBeenCalledWith("GET /health");
  });

  it("ID を含む経路は、実際のパスの値ではなくパターンで名付ける", async () => {
    const app = createApp({ db: openDatabase(":memory:"), corsOrigins: [] });
    await app.request("/todos/abc123", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ done: true }),
    });
    expect(setTransactionName).toHaveBeenCalledWith("PATCH /todos/:id");
    const names = setTransactionName.mock.calls.map(([name]) => name);
    for (const name of names) {
      expect(name).not.toContain("abc123");
    }
  });

  it("未定義の経路では、末尾に空白を付けず意味のある名前にする", async () => {
    const app = createApp({ db: openDatabase(":memory:"), corsOrigins: [] });
    await app.request("/undefined-path");
    expect(setTransactionName).toHaveBeenCalledTimes(1);
    const [name] = setTransactionName.mock.calls[0] ?? [];
    expect(name).toBeDefined();
    expect(name).not.toMatch(/\s$/);
  });
});
