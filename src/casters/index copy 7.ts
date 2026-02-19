// import { CasterBase } from "src/casters/CasterBase.js";
// import { Context } from "src/context/Context.js";


// class StringCaster extends CasterBase<string> {
//   protected runCast(p: any) {
//     return String(p ?? "");
//   }
//   protected runCastToPlain(v: string) {
//     return v;
//   }
// }

// class NumberCaster extends CasterBase<number> {
//   protected runCast(p: any, ctx: Context) {
//     const n = Number(p);
//     if (isNaN(n)) throw new Error(ctx.formatError(`"${p}" is not a number`));
//     return n;
//   }
//   protected runCastToPlain(v: number) {
//     return v;
//   }
// }

// class BooleanCaster extends CasterBase<boolean> {
//   protected runCast(p: any) {
//     return Boolean(p);
//   }
//   protected runCastToPlain(v: boolean) {
//     return v;
//   }
// }

// // --- Wrappers / Logic Casters ---

// class RequiredCaster<T> extends CasterBase<NonNullable<T>> {
//   constructor(private inner: Caster<T>) {
//     super();
//   }
//   protected runCast(p: any, ctx: Context) {
//     const v = this.inner.cast(p, ctx);
//     if (v === null || v === undefined)
//       throw new Error(ctx.formatError("Value is required"));
//     return v as NonNullable<T>;
//   }
//   protected runCastToPlain(v: NonNullable<T>, ctx: Context) {
//     return this.inner.castToPlain(v, ctx);
//   }
// }

// class DefaultCaster<T> extends CasterBase<T> {
//   constructor(
//     private inner: Caster<T>,
//     private def: T,
//   ) {
//     super();
//   }
//   protected runCast(p: any, ctx: Context) {
//     return p === null || p === undefined ? this.def : this.inner.cast(p, ctx);
//   }
//   protected runCastToPlain(v: T, ctx: Context) {
//     return this.inner.castToPlain(v, ctx);
//   }
// }

// class RenameCaster<T> extends CasterBase<T> {
//   constructor(
//     private inner: Caster<T>,
//     public readonly apiKey: string,
//   ) {
//     super();
//   }
//   protected runCast(p: any, ctx: Context) {
//     return this.inner.cast(p, ctx);
//   }
//   protected runCastToPlain(v: T, ctx: Context) {
//     return this.inner.castToPlain(v, ctx);
//   }
// }

// class TransformCaster<T, U> extends CasterBase<U> {
//   constructor(
//     private inner: Caster<T>,
//     private to: (v: T) => U,
//     private from: (v: U) => T,
//   ) {
//     super();
//   }
//   protected runCast(p: any, ctx: Context) {
//     return this.to(this.inner.cast(p, ctx));
//   }
//   protected runCastToPlain(v: U, ctx: Context) {
//     return this.inner.castToPlain(this.from(v), ctx);
//   }
// }

// class ValidationCaster<T> extends CasterBase<T> {
//   constructor(
//     private inner: Caster<T>,
//     private validator: (v: T) => string | void,
//   ) {
//     super();
//   }
//   protected runCast(p: any, ctx: Context) {
//     const v = this.inner.cast(p, ctx);
//     const err = this.validator(v);
//     if (err) throw new Error(ctx.formatError(err));
//     return v;
//   }
//   protected runCastToPlain(v: T, ctx: Context) {
//     return this.inner.castToPlain(v, ctx);
//   }
// }

// // --- Structural Casters ---

// class ObjectCaster<T extends object> extends CasterBase<T> {
//   constructor(private shape: { [K in keyof T]: Caster<T[K]> }) {
//     super();
//   }

//   protected runCast(plain: any, ctx: Context): T {
//     if (!plain || typeof plain !== "object")
//       throw new Error(ctx.formatError("Expected an object"));
//     const result = {} as any;
//     for (const key in this.shape) {
//       const caster = this.shape[key];
//       const sourceKey = caster instanceof RenameCaster ? caster.apiKey : key;
//       result[key] = caster.cast(plain[sourceKey], ctx.extend(key));
//     }
//     return result;
//   }

//   protected runCastToPlain(value: T, ctx: Context): any {
//     const result = {} as any;
//     for (const key in this.shape) {
//       const caster = this.shape[key];
//       const targetKey = caster instanceof RenameCaster ? caster.apiKey : key;
//       result[targetKey] = caster.castToPlain(
//         (value as any)[key],
//         ctx.extend(key),
//       );
//     }
//     return result;
//   }
// }

// class ArrayCaster<T> extends CasterBase<T[]> {
//   constructor(private itemCaster: Caster<T>) {
//     super();
//   }
//   protected runCast(p: any, ctx: Context): T[] {
//     if (!Array.isArray(p))
//       throw new Error(ctx.formatError("Expected an array"));
//     return p.map((item, i) => this.itemCaster.cast(item, ctx.extend(i)));
//   }
//   protected runCastToPlain(v: T[], ctx: Context): any[] {
//     return v.map((item, i) => this.itemCaster.castToPlain(item, ctx.extend(i)));
//   }
// }
