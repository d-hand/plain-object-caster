import { CasterBase } from "src/casters/CasterBase.js";
import { Context } from "src/context/Context.js";
import { Caster } from "src/casters/Caster.js";

export type ObjectCasterMap<T> = { [K in keyof T]: Caster<T[K]> }

export class ObjectCaster<T extends object> extends CasterBase<T> {
  constructor(private casters: ObjectCasterMap<T>) {
    super();
  }

  runCast(plain: any, ctx: Context): T {
    if (plain === null || plain === undefined) {
      return plain;
    }

    if (typeof plain !== "object") {
      ctx.throwError("Expected an object");
    }

    const result = {...plain};
    for (const key in this.casters) {
      const caster = this.casters[key];
      result[key] = caster.runCast(plain[key], ctx.extend(key));
    }

    return result;
  }

  runCastToPlain(object: T, ctx: Context): T {
    if (object === null || object === undefined) {
      return object;
    }

    if (typeof object !== "object") {
      ctx.throwError("Expected an object");
    }


    const result = {...object};
    for (const key in this.casters) {
      const caster = this.casters[key];
      result[key] = caster.runCastToPlain(object[key], ctx.extend(key));
    }

    return result;
  }
}

export function object<T extends object>(casters: ObjectCasterMap<T>): ObjectCaster<T> {
  return new ObjectCaster<T>(casters);
}