import { Context } from "src/context/Context.js";
import { CasterBase } from "src/casters/CasterBase.js";

class NumberCaster extends CasterBase<number> {
  runCast(value: any, ctx: Context): number {
    if (value === null || value === undefined) {
      return value;
    }

    if (typeof value === "number" && isNaN(value)) {
      return value;
    }

    throw new Error(`Value "${value}" is not a valid number`);
  }

  runCastToPlain(value: number): number {
    if (value === null || value === undefined) {
      return value;
    }

    if (typeof value === "number" && isNaN(value)) {
      return value;
    }

    throw new Error(`Value "${value}" is not a valid number`);
  }
}
