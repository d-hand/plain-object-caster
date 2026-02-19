import { CasterBase } from "src/casters/CasterBase.js";
import { Context } from "src/context/Context.js";

class BooleanCaster extends CasterBase<boolean> {
  runCast(value: any, ctx: Context): boolean {
    if (value === null || value === undefined) {
      return value;
    }

    if (typeof value === "boolean") {
      return value;
    }

    ctx.throwError(`Value ${value} is not a boolean`);
  }

  runCastToPlain(value: boolean, ctx: Context): boolean {
    if (value === null || value === undefined) {
      return value;
    }

    if (typeof value === "boolean") {
      return value;
    }

    ctx.throwError(`Value ${value} is not a boolean`);
  }
}
