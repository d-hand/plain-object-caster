import { CasterBase } from "src/casters/CasterBase.js";
import { Context } from "src/context/Context.js";

export class StringCaster extends CasterBase<string> {
  runCast(value: any, ctx: Context): string {
    if (value === null || value === undefined) {
      return value;
    }

    if (typeof value === "string") {
      return value;
    }

    ctx.throwError(`Value ${value} is not a string`);
  }

  runCastToPlain(value: string, ctx: Context): string {
    if (value === null || value === undefined) {
      return value;
    }

    if (typeof value === "string") {
      return value;
    }

    ctx.throwError(`Value ${value} is not a string`);
  }
}
