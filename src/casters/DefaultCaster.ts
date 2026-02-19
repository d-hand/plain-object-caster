import { CasterBase } from "src/casters/CasterBase.js";
import { Context } from "src/context/Context.js";
import { Caster } from "./Caster.js";

export class DefaultCaster<T> extends CasterBase<T> {
  constructor(
    private def: T,
    private base?: Caster<T>,
  ) {
    super();
  }

  runCast(value: any, ctx: Context): T {
    if (value === null || value === undefined) {
      value = this.def;
    }

    return this.base?.runCast(value, ctx) ?? value;
  }

  runCastToPlain(value: T, ctx: Context): T {
    if (value === null || value === undefined) {
      value = this.def;
    }

    return this.base?.runCastToPlain(value, ctx) ?? value;
  }
}
