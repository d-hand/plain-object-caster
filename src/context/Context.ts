export class Context {
  constructor(public readonly path: string = "") {}

  extend(key: string | number): Context {
    return new Context(this.path + "." + key);
  };

  formatError(message: string): string {
    const pathStr = this.path.length > 0 ? ` at "${this.path}"` : "";
    return `Cast error${pathStr}: ${message}`;
  };

  throwError(message: string): never  {
    throw new Error(this.formatError(message));
  }
}
