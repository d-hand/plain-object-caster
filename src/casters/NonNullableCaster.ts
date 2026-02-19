import { CasterBase } from "src/casters/CasterBase.js";
import { Context } from "src/context/Context.js";
import { Caster } from "./Caster.js";

export class NonNullableCaster<T> extends CasterBase<NonNullable<T>> {
  constructor(private base?: Caster<T>) {
    super();
  }

  runCast(value: any, ctx: Context): NonNullable<T> {
    if (value === null || value === undefined) {
      ctx.throwError("Value is required");
    }

    return this.base?.runCast(value, ctx) ?? value;
  }

  runCastToPlain(
    value: NonNullable<T>,
    ctx: Context,
  ): NonNullable<T> {
    if (value === null || value === undefined) {
      ctx.throwError("Value is required");
    }

    return this.base?.runCastToPlain(value, ctx) ?? value;
  }
}
