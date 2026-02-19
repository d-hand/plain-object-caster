import { Context } from "src/context/Context.js";

export abstract class Caster<T> {
  cast(value: any): T {
    return this.runCast(value, new Context());
  }

  castToPlain(value: T): any {
    return this.runCastToPlain(value, new Context());
  }

  abstract runCast(value: any, ctx: Context): T;
  abstract runCastToPlain(value: T, ctx: Context): any;
}

