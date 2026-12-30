import type { MiddlewareHandler } from "hono";
import { routePath } from "hono/route";
import newrelic from "newrelic";

/**
 * APM のトランザクション名を、要求に当たったルートのパターンとメソッドから付けるミドルウェア（SLI-2）。
 * src/app.ts で、ルートの登録より前に登録する。
 *
 * - 名前は「<メソッド> <ルートのパターン>」（例: `GET /todos`、`PATCH /todos/:id`）。
 *   要求に当たったルートのパターンを使い、実際のパス（ID などの値）を名前に含めない。
 * - 一致したルートのパターンが無い（未定義の経路）ときは、メソッドだけを名前にする。
 * - ログに業務データ（ToDo の本文など）を出さない（この関数は何も出力しない）。
 */
export const transactionName: MiddlewareHandler = async (c, next) => {
  await next();
  const pattern = routePath(c, -1);
  newrelic.setTransactionName(pattern ? `${c.req.method} ${pattern}` : c.req.method);
};
