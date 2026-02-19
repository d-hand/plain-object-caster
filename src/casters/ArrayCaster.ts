import { CasterBase } from "src/casters/CasterBase.js";
import { Context } from "src/context/Context.js";
import { Caster } from "src/casters/Caster.js";

export class ArrayCaster<T> extends CasterBase<T[]> {
  constructor(private itemCaster: Caster<T>) {
    super();
  }

  runCast(plain: any[], ctx: Context): T[] {
    if (plain === null || plain === undefined) {
      return plain;
    }

    if (!Array.isArray(plain)) {
      throw new Error(ctx.formatError("Expected an array"));
    }

    return plain.map((item, i) => this.itemCaster.runCast(item, ctx.extend(i)));
  }

  runCastToPlain(array: T[], ctx: Context): any[] {
    if (array === null || array === undefined) {
      return array;
    }

    if (!Array.isArray(array)) {
      throw new Error(ctx.formatError("Expected an array"));
    }

    return array.map((item, i) => this.itemCaster.runCastToPlain(item, ctx.extend(i)));
  }
}
