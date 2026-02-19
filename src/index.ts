// /**
//  * Context for tracking paths during casting
//  */
// export class CastContext {
//   constructor(
//     public readonly path: (string | number)[] = [],
//     public readonly errors: { path: string; message: string }[] = [],
//   ) {}

//   extend(key: string | number): CastContext {
//     return new CastContext([...this.path, key], this.errors);
//   }

//   formatError(message: string): string {
//     const pathStr = this.path.length > 0 ? ` at "${this.path.join(".")}"` : "";
//     return `Cast error${pathStr}: ${message}`;
//   }
// }

// /**
//  * Base abstract class for all Casters
//  */
// export abstract class Caster<T> {
//   cast(plain: any, ctx: CastContext = new CastContext()): T {
//     return this.runCast(plain, ctx);
//   }

//   castToPlain(value: T, ctx: CastContext = new CastContext()): any {
//     return this.runCastToPlain(value, ctx);
//   }

//   protected abstract runCast(plain: any, ctx: CastContext): T;
//   protected abstract runCastToPlain(value: T, ctx: CastContext): any;

//   // --- Modifiers ---

//   notNullable(): Caster<NonNullable<T>> {
//     return new RequiredCaster(this);
//   }

// //   default(value: NonNullable<T>): Caster<NonNullable<T>> {
// //     return new DefaultCaster(this, value);
// //   }

//   rename(apiKey: string): Caster<T> {
//     return new RenameCaster(this, apiKey);
//   }

//   transform<U>(to: (v: T) => U, from: (v: U) => T): Caster<U> {
//     return new TransformCaster(this, to, from);
//   }

//   refine(validator: (v: T) => string | void): Caster<T> {
//     return new ValidationCaster(this, validator);
//   }
// }

// // --- Atomic Casters ---

// class StringCaster extends Caster<string> {
//   protected runCast(p: any) {
//     return String(p ?? "");
//   }
//   protected runCastToPlain(v: string) {
//     return v;
//   }
// }

// class NumberCaster extends Caster<number> {
//   protected runCast(p: any, ctx: CastContext) {
//     const n = Number(p);
//     if (isNaN(n)) throw new Error(ctx.formatError(`"${p}" is not a number`));
//     return n;
//   }
//   protected runCastToPlain(v: number) {
//     return v;
//   }
// }

// class BooleanCaster extends Caster<boolean> {
//   protected runCast(p: any) {
//     return Boolean(p);
//   }
//   protected runCastToPlain(v: boolean) {
//     return v;
//   }
// }

// // --- Wrappers / Logic Casters ---

// class RequiredCaster<T> extends Caster<NonNullable<T>> {
//   constructor(private inner: Caster<T>) {
//     super();
//   }
//   protected runCast(p: any, ctx: CastContext) {
//     const v = this.inner.cast(p, ctx);
//     if (v === null || v === undefined)
//       throw new Error(ctx.formatError("Value is required"));
//     return v as NonNullable<T>;
//   }
//   protected runCastToPlain(v: NonNullable<T>, ctx: CastContext) {
//     return this.inner.castToPlain(v, ctx);
//   }
// }

// class DefaultCaster<T> extends Caster<T> {
//   constructor(
//     private inner: Caster<T>,
//     private def: T,
//   ) {
//     super();
//   }
//   protected runCast(p: any, ctx: CastContext) {
//     return p === null || p === undefined ? this.def : this.inner.cast(p, ctx);
//   }
//   protected runCastToPlain(v: T, ctx: CastContext) {
//     return this.inner.castToPlain(v, ctx);
//   }
// }

// class RenameCaster<T> extends Caster<T> {
//   constructor(
//     private inner: Caster<T>,
//     public readonly apiKey: string,
//   ) {
//     super();
//   }
//   protected runCast(p: any, ctx: CastContext) {
//     return this.inner.cast(p, ctx);
//   }
//   protected runCastToPlain(v: T, ctx: CastContext) {
//     return this.inner.castToPlain(v, ctx);
//   }
// }

// class TransformCaster<T, U> extends Caster<U> {
//   constructor(
//     private inner: Caster<T>,
//     private to: (v: T) => U,
//     private from: (v: U) => T,
//   ) {
//     super();
//   }
//   protected runCast(p: any, ctx: CastContext) {
//     return this.to(this.inner.cast(p, ctx));
//   }
//   protected runCastToPlain(v: U, ctx: CastContext) {
//     return this.inner.castToPlain(this.from(v), ctx);
//   }
// }

// class ValidationCaster<T> extends Caster<T> {
//   constructor(
//     private inner: Caster<T>,
//     private validator: (v: T) => string | void,
//   ) {
//     super();
//   }
//   protected runCast(p: any, ctx: CastContext) {
//     const v = this.inner.cast(p, ctx);
//     const err = this.validator(v);
//     if (err) throw new Error(ctx.formatError(err));
//     return v;
//   }
//   protected runCastToPlain(v: T, ctx: CastContext) {
//     return this.inner.castToPlain(v, ctx);
//   }
// }

// // --- Structural Casters ---

// class ObjectCaster<T extends object> extends Caster<T> {
//   constructor(private shape: { [K in keyof T]: Caster<T[K]> }) {
//     super();
//   }

//   protected runCast(plain: any, ctx: CastContext): T {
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

//   protected runCastToPlain(value: T, ctx: CastContext): any {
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

// class ArrayCaster<T> extends Caster<T[]> {
//   constructor(private itemCaster: Caster<T>) {
//     super();
//   }
//   protected runCast(p: any, ctx: CastContext): T[] {
//     if (!Array.isArray(p))
//       throw new Error(ctx.formatError("Expected an array"));
//     return p.map((item, i) => this.itemCaster.cast(item, ctx.extend(i)));
//   }
//   protected runCastToPlain(v: T[], ctx: CastContext): any[] {
//     return v.map((item, i) => this.itemCaster.castToPlain(item, ctx.extend(i)));
//   }
// }

// // --- Factory ---

// export const v = {
//   string: () => new StringCaster(),
//   number: () => new NumberCaster(),
//   boolean: () => new BooleanCaster(),
//   array: <T>(item: Caster<T>) => new ArrayCaster(item),
//   object: <T extends object>(shape: { [K in keyof T]: Caster<T[K]> }) =>
//     new ObjectCaster<T>(shape),
//   date: () =>
//     new StringCaster().transform(
//       (s) => new Date(s),
//       (d) => d.toISOString(),
//     ),
// };
