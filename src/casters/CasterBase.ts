import { Caster } from "src/casters/Caster.js";
import { NonNullableCaster } from "./NonNullableCaster.js";

export abstract class CasterBase<T> extends Caster<T> {
  notNullable(): Caster<NonNullable<T>> {
    return new NonNullableCaster(this);
  }

//   default(value: NonNullable<T>): Caster<NonNullable<T>> {
//     return new DefaultCaster(this, value);
//   }

  // rename(apiKey: string): Caster<T> {
  //   return new RenameCaster(this, apiKey);
  // }

  // transform<U>(to: (v: T) => U, from: (v: U) => T): Caster<U> {
  //   return new TransformCaster(this, to, from);
  // }

  // refine(validator: (v: T) => string | void): Caster<T> {
  //   return new ValidationCaster(this, validator);
  // }
}

