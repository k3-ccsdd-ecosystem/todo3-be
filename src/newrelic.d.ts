// New Relic（APM エージェント、newrelic）は型定義を同梱しないため、計装で使う API だけを宣言する。
// 依存の追加ではなく、package.json が持つ既存の依存 newrelic の型の補完。
declare module "newrelic" {
  interface NewRelicAgent {
    /** 実行中のトランザクションに名前を付ける。APM で操作を区別するために使う */
    setTransactionName(name: string): void;
  }
  const newrelic: NewRelicAgent;
  export default newrelic;
}
