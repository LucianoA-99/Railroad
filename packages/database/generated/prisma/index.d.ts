
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model estaciones
 * 
 */
export type estaciones = $Result.DefaultSelection<Prisma.$estacionesPayload>
/**
 * Model eventos
 * 
 */
export type eventos = $Result.DefaultSelection<Prisma.$eventosPayload>
/**
 * Model eventotramo
 * 
 */
export type eventotramo = $Result.DefaultSelection<Prisma.$eventotramoPayload>
/**
 * Model posiciontren
 * 
 */
export type posiciontren = $Result.DefaultSelection<Prisma.$posiciontrenPayload>
/**
 * Model posiciontren_actual
 * 
 */
export type posiciontren_actual = $Result.DefaultSelection<Prisma.$posiciontren_actualPayload>
/**
 * Model roles
 * 
 */
export type roles = $Result.DefaultSelection<Prisma.$rolesPayload>
/**
 * Model rutaestacion
 * 
 */
export type rutaestacion = $Result.DefaultSelection<Prisma.$rutaestacionPayload>
/**
 * Model rutas
 * 
 */
export type rutas = $Result.DefaultSelection<Prisma.$rutasPayload>
/**
 * Model tramoruta
 * 
 */
export type tramoruta = $Result.DefaultSelection<Prisma.$tramorutaPayload>
/**
 * Model tramo_reserva
 * 
 */
export type tramo_reserva = $Result.DefaultSelection<Prisma.$tramo_reservaPayload>
/**
 * Model trenes
 * 
 */
export type trenes = $Result.DefaultSelection<Prisma.$trenesPayload>
/**
 * Model trenruta
 * *
 *  * Valores:
 *  * -"RUNNING"
 *  * -"PAUSED"
 *  * -"STOPPED"
 */
export type trenruta = $Result.DefaultSelection<Prisma.$trenrutaPayload>
/**
 * Model usuarios
 * 
 */
export type usuarios = $Result.DefaultSelection<Prisma.$usuariosPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Estaciones
 * const estaciones = await prisma.estaciones.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Estaciones
   * const estaciones = await prisma.estaciones.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.estaciones`: Exposes CRUD operations for the **estaciones** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Estaciones
    * const estaciones = await prisma.estaciones.findMany()
    * ```
    */
  get estaciones(): Prisma.estacionesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.eventos`: Exposes CRUD operations for the **eventos** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Eventos
    * const eventos = await prisma.eventos.findMany()
    * ```
    */
  get eventos(): Prisma.eventosDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.eventotramo`: Exposes CRUD operations for the **eventotramo** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Eventotramos
    * const eventotramos = await prisma.eventotramo.findMany()
    * ```
    */
  get eventotramo(): Prisma.eventotramoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.posiciontren`: Exposes CRUD operations for the **posiciontren** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Posiciontrens
    * const posiciontrens = await prisma.posiciontren.findMany()
    * ```
    */
  get posiciontren(): Prisma.posiciontrenDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.posiciontren_actual`: Exposes CRUD operations for the **posiciontren_actual** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Posiciontren_actuals
    * const posiciontren_actuals = await prisma.posiciontren_actual.findMany()
    * ```
    */
  get posiciontren_actual(): Prisma.posiciontren_actualDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.roles`: Exposes CRUD operations for the **roles** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Roles
    * const roles = await prisma.roles.findMany()
    * ```
    */
  get roles(): Prisma.rolesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.rutaestacion`: Exposes CRUD operations for the **rutaestacion** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Rutaestacions
    * const rutaestacions = await prisma.rutaestacion.findMany()
    * ```
    */
  get rutaestacion(): Prisma.rutaestacionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.rutas`: Exposes CRUD operations for the **rutas** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Rutas
    * const rutas = await prisma.rutas.findMany()
    * ```
    */
  get rutas(): Prisma.rutasDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.tramoruta`: Exposes CRUD operations for the **tramoruta** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Tramorutas
    * const tramorutas = await prisma.tramoruta.findMany()
    * ```
    */
  get tramoruta(): Prisma.tramorutaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.tramo_reserva`: Exposes CRUD operations for the **tramo_reserva** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Tramo_reservas
    * const tramo_reservas = await prisma.tramo_reserva.findMany()
    * ```
    */
  get tramo_reserva(): Prisma.tramo_reservaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.trenes`: Exposes CRUD operations for the **trenes** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Trenes
    * const trenes = await prisma.trenes.findMany()
    * ```
    */
  get trenes(): Prisma.trenesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.trenruta`: Exposes CRUD operations for the **trenruta** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Trenrutas
    * const trenrutas = await prisma.trenruta.findMany()
    * ```
    */
  get trenruta(): Prisma.trenrutaDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.usuarios`: Exposes CRUD operations for the **usuarios** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Usuarios
    * const usuarios = await prisma.usuarios.findMany()
    * ```
    */
  get usuarios(): Prisma.usuariosDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.5.0
   * Query Engine version: 280c870be64f457428992c43c1f6d557fab6e29e
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    estaciones: 'estaciones',
    eventos: 'eventos',
    eventotramo: 'eventotramo',
    posiciontren: 'posiciontren',
    posiciontren_actual: 'posiciontren_actual',
    roles: 'roles',
    rutaestacion: 'rutaestacion',
    rutas: 'rutas',
    tramoruta: 'tramoruta',
    tramo_reserva: 'tramo_reserva',
    trenes: 'trenes',
    trenruta: 'trenruta',
    usuarios: 'usuarios'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "estaciones" | "eventos" | "eventotramo" | "posiciontren" | "posiciontren_actual" | "roles" | "rutaestacion" | "rutas" | "tramoruta" | "tramo_reserva" | "trenes" | "trenruta" | "usuarios"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      estaciones: {
        payload: Prisma.$estacionesPayload<ExtArgs>
        fields: Prisma.estacionesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.estacionesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$estacionesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.estacionesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$estacionesPayload>
          }
          findFirst: {
            args: Prisma.estacionesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$estacionesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.estacionesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$estacionesPayload>
          }
          findMany: {
            args: Prisma.estacionesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$estacionesPayload>[]
          }
          create: {
            args: Prisma.estacionesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$estacionesPayload>
          }
          createMany: {
            args: Prisma.estacionesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.estacionesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$estacionesPayload>
          }
          update: {
            args: Prisma.estacionesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$estacionesPayload>
          }
          deleteMany: {
            args: Prisma.estacionesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.estacionesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.estacionesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$estacionesPayload>
          }
          aggregate: {
            args: Prisma.EstacionesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEstaciones>
          }
          groupBy: {
            args: Prisma.estacionesGroupByArgs<ExtArgs>
            result: $Utils.Optional<EstacionesGroupByOutputType>[]
          }
          count: {
            args: Prisma.estacionesCountArgs<ExtArgs>
            result: $Utils.Optional<EstacionesCountAggregateOutputType> | number
          }
        }
      }
      eventos: {
        payload: Prisma.$eventosPayload<ExtArgs>
        fields: Prisma.eventosFieldRefs
        operations: {
          findUnique: {
            args: Prisma.eventosFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$eventosPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.eventosFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$eventosPayload>
          }
          findFirst: {
            args: Prisma.eventosFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$eventosPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.eventosFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$eventosPayload>
          }
          findMany: {
            args: Prisma.eventosFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$eventosPayload>[]
          }
          create: {
            args: Prisma.eventosCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$eventosPayload>
          }
          createMany: {
            args: Prisma.eventosCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.eventosDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$eventosPayload>
          }
          update: {
            args: Prisma.eventosUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$eventosPayload>
          }
          deleteMany: {
            args: Prisma.eventosDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.eventosUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.eventosUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$eventosPayload>
          }
          aggregate: {
            args: Prisma.EventosAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEventos>
          }
          groupBy: {
            args: Prisma.eventosGroupByArgs<ExtArgs>
            result: $Utils.Optional<EventosGroupByOutputType>[]
          }
          count: {
            args: Prisma.eventosCountArgs<ExtArgs>
            result: $Utils.Optional<EventosCountAggregateOutputType> | number
          }
        }
      }
      eventotramo: {
        payload: Prisma.$eventotramoPayload<ExtArgs>
        fields: Prisma.eventotramoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.eventotramoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$eventotramoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.eventotramoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$eventotramoPayload>
          }
          findFirst: {
            args: Prisma.eventotramoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$eventotramoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.eventotramoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$eventotramoPayload>
          }
          findMany: {
            args: Prisma.eventotramoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$eventotramoPayload>[]
          }
          create: {
            args: Prisma.eventotramoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$eventotramoPayload>
          }
          createMany: {
            args: Prisma.eventotramoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.eventotramoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$eventotramoPayload>
          }
          update: {
            args: Prisma.eventotramoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$eventotramoPayload>
          }
          deleteMany: {
            args: Prisma.eventotramoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.eventotramoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.eventotramoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$eventotramoPayload>
          }
          aggregate: {
            args: Prisma.EventotramoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEventotramo>
          }
          groupBy: {
            args: Prisma.eventotramoGroupByArgs<ExtArgs>
            result: $Utils.Optional<EventotramoGroupByOutputType>[]
          }
          count: {
            args: Prisma.eventotramoCountArgs<ExtArgs>
            result: $Utils.Optional<EventotramoCountAggregateOutputType> | number
          }
        }
      }
      posiciontren: {
        payload: Prisma.$posiciontrenPayload<ExtArgs>
        fields: Prisma.posiciontrenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.posiciontrenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$posiciontrenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.posiciontrenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$posiciontrenPayload>
          }
          findFirst: {
            args: Prisma.posiciontrenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$posiciontrenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.posiciontrenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$posiciontrenPayload>
          }
          findMany: {
            args: Prisma.posiciontrenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$posiciontrenPayload>[]
          }
          create: {
            args: Prisma.posiciontrenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$posiciontrenPayload>
          }
          createMany: {
            args: Prisma.posiciontrenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.posiciontrenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$posiciontrenPayload>
          }
          update: {
            args: Prisma.posiciontrenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$posiciontrenPayload>
          }
          deleteMany: {
            args: Prisma.posiciontrenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.posiciontrenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.posiciontrenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$posiciontrenPayload>
          }
          aggregate: {
            args: Prisma.PosiciontrenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePosiciontren>
          }
          groupBy: {
            args: Prisma.posiciontrenGroupByArgs<ExtArgs>
            result: $Utils.Optional<PosiciontrenGroupByOutputType>[]
          }
          count: {
            args: Prisma.posiciontrenCountArgs<ExtArgs>
            result: $Utils.Optional<PosiciontrenCountAggregateOutputType> | number
          }
        }
      }
      posiciontren_actual: {
        payload: Prisma.$posiciontren_actualPayload<ExtArgs>
        fields: Prisma.posiciontren_actualFieldRefs
        operations: {
          findUnique: {
            args: Prisma.posiciontren_actualFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$posiciontren_actualPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.posiciontren_actualFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$posiciontren_actualPayload>
          }
          findFirst: {
            args: Prisma.posiciontren_actualFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$posiciontren_actualPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.posiciontren_actualFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$posiciontren_actualPayload>
          }
          findMany: {
            args: Prisma.posiciontren_actualFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$posiciontren_actualPayload>[]
          }
          create: {
            args: Prisma.posiciontren_actualCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$posiciontren_actualPayload>
          }
          createMany: {
            args: Prisma.posiciontren_actualCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.posiciontren_actualDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$posiciontren_actualPayload>
          }
          update: {
            args: Prisma.posiciontren_actualUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$posiciontren_actualPayload>
          }
          deleteMany: {
            args: Prisma.posiciontren_actualDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.posiciontren_actualUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.posiciontren_actualUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$posiciontren_actualPayload>
          }
          aggregate: {
            args: Prisma.Posiciontren_actualAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePosiciontren_actual>
          }
          groupBy: {
            args: Prisma.posiciontren_actualGroupByArgs<ExtArgs>
            result: $Utils.Optional<Posiciontren_actualGroupByOutputType>[]
          }
          count: {
            args: Prisma.posiciontren_actualCountArgs<ExtArgs>
            result: $Utils.Optional<Posiciontren_actualCountAggregateOutputType> | number
          }
        }
      }
      roles: {
        payload: Prisma.$rolesPayload<ExtArgs>
        fields: Prisma.rolesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.rolesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.rolesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolesPayload>
          }
          findFirst: {
            args: Prisma.rolesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.rolesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolesPayload>
          }
          findMany: {
            args: Prisma.rolesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolesPayload>[]
          }
          create: {
            args: Prisma.rolesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolesPayload>
          }
          createMany: {
            args: Prisma.rolesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.rolesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolesPayload>
          }
          update: {
            args: Prisma.rolesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolesPayload>
          }
          deleteMany: {
            args: Prisma.rolesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.rolesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.rolesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolesPayload>
          }
          aggregate: {
            args: Prisma.RolesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRoles>
          }
          groupBy: {
            args: Prisma.rolesGroupByArgs<ExtArgs>
            result: $Utils.Optional<RolesGroupByOutputType>[]
          }
          count: {
            args: Prisma.rolesCountArgs<ExtArgs>
            result: $Utils.Optional<RolesCountAggregateOutputType> | number
          }
        }
      }
      rutaestacion: {
        payload: Prisma.$rutaestacionPayload<ExtArgs>
        fields: Prisma.rutaestacionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.rutaestacionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rutaestacionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.rutaestacionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rutaestacionPayload>
          }
          findFirst: {
            args: Prisma.rutaestacionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rutaestacionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.rutaestacionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rutaestacionPayload>
          }
          findMany: {
            args: Prisma.rutaestacionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rutaestacionPayload>[]
          }
          create: {
            args: Prisma.rutaestacionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rutaestacionPayload>
          }
          createMany: {
            args: Prisma.rutaestacionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.rutaestacionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rutaestacionPayload>
          }
          update: {
            args: Prisma.rutaestacionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rutaestacionPayload>
          }
          deleteMany: {
            args: Prisma.rutaestacionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.rutaestacionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.rutaestacionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rutaestacionPayload>
          }
          aggregate: {
            args: Prisma.RutaestacionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRutaestacion>
          }
          groupBy: {
            args: Prisma.rutaestacionGroupByArgs<ExtArgs>
            result: $Utils.Optional<RutaestacionGroupByOutputType>[]
          }
          count: {
            args: Prisma.rutaestacionCountArgs<ExtArgs>
            result: $Utils.Optional<RutaestacionCountAggregateOutputType> | number
          }
        }
      }
      rutas: {
        payload: Prisma.$rutasPayload<ExtArgs>
        fields: Prisma.rutasFieldRefs
        operations: {
          findUnique: {
            args: Prisma.rutasFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rutasPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.rutasFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rutasPayload>
          }
          findFirst: {
            args: Prisma.rutasFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rutasPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.rutasFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rutasPayload>
          }
          findMany: {
            args: Prisma.rutasFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rutasPayload>[]
          }
          create: {
            args: Prisma.rutasCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rutasPayload>
          }
          createMany: {
            args: Prisma.rutasCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.rutasDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rutasPayload>
          }
          update: {
            args: Prisma.rutasUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rutasPayload>
          }
          deleteMany: {
            args: Prisma.rutasDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.rutasUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.rutasUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rutasPayload>
          }
          aggregate: {
            args: Prisma.RutasAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRutas>
          }
          groupBy: {
            args: Prisma.rutasGroupByArgs<ExtArgs>
            result: $Utils.Optional<RutasGroupByOutputType>[]
          }
          count: {
            args: Prisma.rutasCountArgs<ExtArgs>
            result: $Utils.Optional<RutasCountAggregateOutputType> | number
          }
        }
      }
      tramoruta: {
        payload: Prisma.$tramorutaPayload<ExtArgs>
        fields: Prisma.tramorutaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.tramorutaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tramorutaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.tramorutaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tramorutaPayload>
          }
          findFirst: {
            args: Prisma.tramorutaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tramorutaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.tramorutaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tramorutaPayload>
          }
          findMany: {
            args: Prisma.tramorutaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tramorutaPayload>[]
          }
          create: {
            args: Prisma.tramorutaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tramorutaPayload>
          }
          createMany: {
            args: Prisma.tramorutaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.tramorutaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tramorutaPayload>
          }
          update: {
            args: Prisma.tramorutaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tramorutaPayload>
          }
          deleteMany: {
            args: Prisma.tramorutaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.tramorutaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.tramorutaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tramorutaPayload>
          }
          aggregate: {
            args: Prisma.TramorutaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTramoruta>
          }
          groupBy: {
            args: Prisma.tramorutaGroupByArgs<ExtArgs>
            result: $Utils.Optional<TramorutaGroupByOutputType>[]
          }
          count: {
            args: Prisma.tramorutaCountArgs<ExtArgs>
            result: $Utils.Optional<TramorutaCountAggregateOutputType> | number
          }
        }
      }
      tramo_reserva: {
        payload: Prisma.$tramo_reservaPayload<ExtArgs>
        fields: Prisma.tramo_reservaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.tramo_reservaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tramo_reservaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.tramo_reservaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tramo_reservaPayload>
          }
          findFirst: {
            args: Prisma.tramo_reservaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tramo_reservaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.tramo_reservaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tramo_reservaPayload>
          }
          findMany: {
            args: Prisma.tramo_reservaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tramo_reservaPayload>[]
          }
          create: {
            args: Prisma.tramo_reservaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tramo_reservaPayload>
          }
          createMany: {
            args: Prisma.tramo_reservaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.tramo_reservaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tramo_reservaPayload>
          }
          update: {
            args: Prisma.tramo_reservaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tramo_reservaPayload>
          }
          deleteMany: {
            args: Prisma.tramo_reservaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.tramo_reservaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.tramo_reservaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tramo_reservaPayload>
          }
          aggregate: {
            args: Prisma.Tramo_reservaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTramo_reserva>
          }
          groupBy: {
            args: Prisma.tramo_reservaGroupByArgs<ExtArgs>
            result: $Utils.Optional<Tramo_reservaGroupByOutputType>[]
          }
          count: {
            args: Prisma.tramo_reservaCountArgs<ExtArgs>
            result: $Utils.Optional<Tramo_reservaCountAggregateOutputType> | number
          }
        }
      }
      trenes: {
        payload: Prisma.$trenesPayload<ExtArgs>
        fields: Prisma.trenesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.trenesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trenesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.trenesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trenesPayload>
          }
          findFirst: {
            args: Prisma.trenesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trenesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.trenesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trenesPayload>
          }
          findMany: {
            args: Prisma.trenesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trenesPayload>[]
          }
          create: {
            args: Prisma.trenesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trenesPayload>
          }
          createMany: {
            args: Prisma.trenesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.trenesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trenesPayload>
          }
          update: {
            args: Prisma.trenesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trenesPayload>
          }
          deleteMany: {
            args: Prisma.trenesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.trenesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.trenesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trenesPayload>
          }
          aggregate: {
            args: Prisma.TrenesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTrenes>
          }
          groupBy: {
            args: Prisma.trenesGroupByArgs<ExtArgs>
            result: $Utils.Optional<TrenesGroupByOutputType>[]
          }
          count: {
            args: Prisma.trenesCountArgs<ExtArgs>
            result: $Utils.Optional<TrenesCountAggregateOutputType> | number
          }
        }
      }
      trenruta: {
        payload: Prisma.$trenrutaPayload<ExtArgs>
        fields: Prisma.trenrutaFieldRefs
        operations: {
          findUnique: {
            args: Prisma.trenrutaFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trenrutaPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.trenrutaFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trenrutaPayload>
          }
          findFirst: {
            args: Prisma.trenrutaFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trenrutaPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.trenrutaFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trenrutaPayload>
          }
          findMany: {
            args: Prisma.trenrutaFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trenrutaPayload>[]
          }
          create: {
            args: Prisma.trenrutaCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trenrutaPayload>
          }
          createMany: {
            args: Prisma.trenrutaCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.trenrutaDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trenrutaPayload>
          }
          update: {
            args: Prisma.trenrutaUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trenrutaPayload>
          }
          deleteMany: {
            args: Prisma.trenrutaDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.trenrutaUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.trenrutaUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trenrutaPayload>
          }
          aggregate: {
            args: Prisma.TrenrutaAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTrenruta>
          }
          groupBy: {
            args: Prisma.trenrutaGroupByArgs<ExtArgs>
            result: $Utils.Optional<TrenrutaGroupByOutputType>[]
          }
          count: {
            args: Prisma.trenrutaCountArgs<ExtArgs>
            result: $Utils.Optional<TrenrutaCountAggregateOutputType> | number
          }
        }
      }
      usuarios: {
        payload: Prisma.$usuariosPayload<ExtArgs>
        fields: Prisma.usuariosFieldRefs
        operations: {
          findUnique: {
            args: Prisma.usuariosFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usuariosPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.usuariosFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usuariosPayload>
          }
          findFirst: {
            args: Prisma.usuariosFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usuariosPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.usuariosFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usuariosPayload>
          }
          findMany: {
            args: Prisma.usuariosFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usuariosPayload>[]
          }
          create: {
            args: Prisma.usuariosCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usuariosPayload>
          }
          createMany: {
            args: Prisma.usuariosCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.usuariosDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usuariosPayload>
          }
          update: {
            args: Prisma.usuariosUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usuariosPayload>
          }
          deleteMany: {
            args: Prisma.usuariosDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.usuariosUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.usuariosUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usuariosPayload>
          }
          aggregate: {
            args: Prisma.UsuariosAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUsuarios>
          }
          groupBy: {
            args: Prisma.usuariosGroupByArgs<ExtArgs>
            result: $Utils.Optional<UsuariosGroupByOutputType>[]
          }
          count: {
            args: Prisma.usuariosCountArgs<ExtArgs>
            result: $Utils.Optional<UsuariosCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    estaciones?: estacionesOmit
    eventos?: eventosOmit
    eventotramo?: eventotramoOmit
    posiciontren?: posiciontrenOmit
    posiciontren_actual?: posiciontren_actualOmit
    roles?: rolesOmit
    rutaestacion?: rutaestacionOmit
    rutas?: rutasOmit
    tramoruta?: tramorutaOmit
    tramo_reserva?: tramo_reservaOmit
    trenes?: trenesOmit
    trenruta?: trenrutaOmit
    usuarios?: usuariosOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type EstacionesCountOutputType
   */

  export type EstacionesCountOutputType = {
    rutaestacion: number
    EstacionFin: number
    EstacionInicio: number
    trenrutaDestino: number
  }

  export type EstacionesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rutaestacion?: boolean | EstacionesCountOutputTypeCountRutaestacionArgs
    EstacionFin?: boolean | EstacionesCountOutputTypeCountEstacionFinArgs
    EstacionInicio?: boolean | EstacionesCountOutputTypeCountEstacionInicioArgs
    trenrutaDestino?: boolean | EstacionesCountOutputTypeCountTrenrutaDestinoArgs
  }

  // Custom InputTypes
  /**
   * EstacionesCountOutputType without action
   */
  export type EstacionesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EstacionesCountOutputType
     */
    select?: EstacionesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * EstacionesCountOutputType without action
   */
  export type EstacionesCountOutputTypeCountRutaestacionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: rutaestacionWhereInput
  }

  /**
   * EstacionesCountOutputType without action
   */
  export type EstacionesCountOutputTypeCountEstacionFinArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: tramorutaWhereInput
  }

  /**
   * EstacionesCountOutputType without action
   */
  export type EstacionesCountOutputTypeCountEstacionInicioArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: tramorutaWhereInput
  }

  /**
   * EstacionesCountOutputType without action
   */
  export type EstacionesCountOutputTypeCountTrenrutaDestinoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: trenrutaWhereInput
  }


  /**
   * Count Type EventosCountOutputType
   */

  export type EventosCountOutputType = {
    eventotramo: number
  }

  export type EventosCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    eventotramo?: boolean | EventosCountOutputTypeCountEventotramoArgs
  }

  // Custom InputTypes
  /**
   * EventosCountOutputType without action
   */
  export type EventosCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EventosCountOutputType
     */
    select?: EventosCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * EventosCountOutputType without action
   */
  export type EventosCountOutputTypeCountEventotramoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: eventotramoWhereInput
  }


  /**
   * Count Type RolesCountOutputType
   */

  export type RolesCountOutputType = {
    usuarios: number
  }

  export type RolesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuarios?: boolean | RolesCountOutputTypeCountUsuariosArgs
  }

  // Custom InputTypes
  /**
   * RolesCountOutputType without action
   */
  export type RolesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RolesCountOutputType
     */
    select?: RolesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RolesCountOutputType without action
   */
  export type RolesCountOutputTypeCountUsuariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: usuariosWhereInput
  }


  /**
   * Count Type RutasCountOutputType
   */

  export type RutasCountOutputType = {
    rutaestacion: number
    tramoruta: number
    trenruta: number
  }

  export type RutasCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rutaestacion?: boolean | RutasCountOutputTypeCountRutaestacionArgs
    tramoruta?: boolean | RutasCountOutputTypeCountTramorutaArgs
    trenruta?: boolean | RutasCountOutputTypeCountTrenrutaArgs
  }

  // Custom InputTypes
  /**
   * RutasCountOutputType without action
   */
  export type RutasCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RutasCountOutputType
     */
    select?: RutasCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RutasCountOutputType without action
   */
  export type RutasCountOutputTypeCountRutaestacionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: rutaestacionWhereInput
  }

  /**
   * RutasCountOutputType without action
   */
  export type RutasCountOutputTypeCountTramorutaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: tramorutaWhereInput
  }

  /**
   * RutasCountOutputType without action
   */
  export type RutasCountOutputTypeCountTrenrutaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: trenrutaWhereInput
  }


  /**
   * Count Type TramorutaCountOutputType
   */

  export type TramorutaCountOutputType = {
    eventotramo: number
  }

  export type TramorutaCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    eventotramo?: boolean | TramorutaCountOutputTypeCountEventotramoArgs
  }

  // Custom InputTypes
  /**
   * TramorutaCountOutputType without action
   */
  export type TramorutaCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TramorutaCountOutputType
     */
    select?: TramorutaCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TramorutaCountOutputType without action
   */
  export type TramorutaCountOutputTypeCountEventotramoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: eventotramoWhereInput
  }


  /**
   * Count Type TrenesCountOutputType
   */

  export type TrenesCountOutputType = {
    posiciontren: number
    trenruta: number
  }

  export type TrenesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    posiciontren?: boolean | TrenesCountOutputTypeCountPosiciontrenArgs
    trenruta?: boolean | TrenesCountOutputTypeCountTrenrutaArgs
  }

  // Custom InputTypes
  /**
   * TrenesCountOutputType without action
   */
  export type TrenesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrenesCountOutputType
     */
    select?: TrenesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TrenesCountOutputType without action
   */
  export type TrenesCountOutputTypeCountPosiciontrenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: posiciontrenWhereInput
  }

  /**
   * TrenesCountOutputType without action
   */
  export type TrenesCountOutputTypeCountTrenrutaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: trenrutaWhereInput
  }


  /**
   * Models
   */

  /**
   * Model estaciones
   */

  export type AggregateEstaciones = {
    _count: EstacionesCountAggregateOutputType | null
    _avg: EstacionesAvgAggregateOutputType | null
    _sum: EstacionesSumAggregateOutputType | null
    _min: EstacionesMinAggregateOutputType | null
    _max: EstacionesMaxAggregateOutputType | null
  }

  export type EstacionesAvgAggregateOutputType = {
    idEstacion: number | null
    lat: Decimal | null
    lon: Decimal | null
  }

  export type EstacionesSumAggregateOutputType = {
    idEstacion: number | null
    lat: Decimal | null
    lon: Decimal | null
  }

  export type EstacionesMinAggregateOutputType = {
    idEstacion: number | null
    NombreEstacion: string | null
    lat: Decimal | null
    lon: Decimal | null
    Accesible: boolean | null
  }

  export type EstacionesMaxAggregateOutputType = {
    idEstacion: number | null
    NombreEstacion: string | null
    lat: Decimal | null
    lon: Decimal | null
    Accesible: boolean | null
  }

  export type EstacionesCountAggregateOutputType = {
    idEstacion: number
    NombreEstacion: number
    lat: number
    lon: number
    Accesible: number
    _all: number
  }


  export type EstacionesAvgAggregateInputType = {
    idEstacion?: true
    lat?: true
    lon?: true
  }

  export type EstacionesSumAggregateInputType = {
    idEstacion?: true
    lat?: true
    lon?: true
  }

  export type EstacionesMinAggregateInputType = {
    idEstacion?: true
    NombreEstacion?: true
    lat?: true
    lon?: true
    Accesible?: true
  }

  export type EstacionesMaxAggregateInputType = {
    idEstacion?: true
    NombreEstacion?: true
    lat?: true
    lon?: true
    Accesible?: true
  }

  export type EstacionesCountAggregateInputType = {
    idEstacion?: true
    NombreEstacion?: true
    lat?: true
    lon?: true
    Accesible?: true
    _all?: true
  }

  export type EstacionesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which estaciones to aggregate.
     */
    where?: estacionesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of estaciones to fetch.
     */
    orderBy?: estacionesOrderByWithRelationInput | estacionesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: estacionesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` estaciones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` estaciones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned estaciones
    **/
    _count?: true | EstacionesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: EstacionesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: EstacionesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EstacionesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EstacionesMaxAggregateInputType
  }

  export type GetEstacionesAggregateType<T extends EstacionesAggregateArgs> = {
        [P in keyof T & keyof AggregateEstaciones]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEstaciones[P]>
      : GetScalarType<T[P], AggregateEstaciones[P]>
  }




  export type estacionesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: estacionesWhereInput
    orderBy?: estacionesOrderByWithAggregationInput | estacionesOrderByWithAggregationInput[]
    by: EstacionesScalarFieldEnum[] | EstacionesScalarFieldEnum
    having?: estacionesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EstacionesCountAggregateInputType | true
    _avg?: EstacionesAvgAggregateInputType
    _sum?: EstacionesSumAggregateInputType
    _min?: EstacionesMinAggregateInputType
    _max?: EstacionesMaxAggregateInputType
  }

  export type EstacionesGroupByOutputType = {
    idEstacion: number
    NombreEstacion: string
    lat: Decimal
    lon: Decimal
    Accesible: boolean
    _count: EstacionesCountAggregateOutputType | null
    _avg: EstacionesAvgAggregateOutputType | null
    _sum: EstacionesSumAggregateOutputType | null
    _min: EstacionesMinAggregateOutputType | null
    _max: EstacionesMaxAggregateOutputType | null
  }

  type GetEstacionesGroupByPayload<T extends estacionesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EstacionesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EstacionesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EstacionesGroupByOutputType[P]>
            : GetScalarType<T[P], EstacionesGroupByOutputType[P]>
        }
      >
    >


  export type estacionesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idEstacion?: boolean
    NombreEstacion?: boolean
    lat?: boolean
    lon?: boolean
    Accesible?: boolean
    rutaestacion?: boolean | estaciones$rutaestacionArgs<ExtArgs>
    EstacionFin?: boolean | estaciones$EstacionFinArgs<ExtArgs>
    EstacionInicio?: boolean | estaciones$EstacionInicioArgs<ExtArgs>
    trenrutaDestino?: boolean | estaciones$trenrutaDestinoArgs<ExtArgs>
    _count?: boolean | EstacionesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["estaciones"]>



  export type estacionesSelectScalar = {
    idEstacion?: boolean
    NombreEstacion?: boolean
    lat?: boolean
    lon?: boolean
    Accesible?: boolean
  }

  export type estacionesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"idEstacion" | "NombreEstacion" | "lat" | "lon" | "Accesible", ExtArgs["result"]["estaciones"]>
  export type estacionesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rutaestacion?: boolean | estaciones$rutaestacionArgs<ExtArgs>
    EstacionFin?: boolean | estaciones$EstacionFinArgs<ExtArgs>
    EstacionInicio?: boolean | estaciones$EstacionInicioArgs<ExtArgs>
    trenrutaDestino?: boolean | estaciones$trenrutaDestinoArgs<ExtArgs>
    _count?: boolean | EstacionesCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $estacionesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "estaciones"
    objects: {
      rutaestacion: Prisma.$rutaestacionPayload<ExtArgs>[]
      EstacionFin: Prisma.$tramorutaPayload<ExtArgs>[]
      EstacionInicio: Prisma.$tramorutaPayload<ExtArgs>[]
      trenrutaDestino: Prisma.$trenrutaPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      idEstacion: number
      NombreEstacion: string
      lat: Prisma.Decimal
      lon: Prisma.Decimal
      Accesible: boolean
    }, ExtArgs["result"]["estaciones"]>
    composites: {}
  }

  type estacionesGetPayload<S extends boolean | null | undefined | estacionesDefaultArgs> = $Result.GetResult<Prisma.$estacionesPayload, S>

  type estacionesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<estacionesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EstacionesCountAggregateInputType | true
    }

  export interface estacionesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['estaciones'], meta: { name: 'estaciones' } }
    /**
     * Find zero or one Estaciones that matches the filter.
     * @param {estacionesFindUniqueArgs} args - Arguments to find a Estaciones
     * @example
     * // Get one Estaciones
     * const estaciones = await prisma.estaciones.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends estacionesFindUniqueArgs>(args: SelectSubset<T, estacionesFindUniqueArgs<ExtArgs>>): Prisma__estacionesClient<$Result.GetResult<Prisma.$estacionesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Estaciones that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {estacionesFindUniqueOrThrowArgs} args - Arguments to find a Estaciones
     * @example
     * // Get one Estaciones
     * const estaciones = await prisma.estaciones.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends estacionesFindUniqueOrThrowArgs>(args: SelectSubset<T, estacionesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__estacionesClient<$Result.GetResult<Prisma.$estacionesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Estaciones that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {estacionesFindFirstArgs} args - Arguments to find a Estaciones
     * @example
     * // Get one Estaciones
     * const estaciones = await prisma.estaciones.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends estacionesFindFirstArgs>(args?: SelectSubset<T, estacionesFindFirstArgs<ExtArgs>>): Prisma__estacionesClient<$Result.GetResult<Prisma.$estacionesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Estaciones that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {estacionesFindFirstOrThrowArgs} args - Arguments to find a Estaciones
     * @example
     * // Get one Estaciones
     * const estaciones = await prisma.estaciones.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends estacionesFindFirstOrThrowArgs>(args?: SelectSubset<T, estacionesFindFirstOrThrowArgs<ExtArgs>>): Prisma__estacionesClient<$Result.GetResult<Prisma.$estacionesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Estaciones that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {estacionesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Estaciones
     * const estaciones = await prisma.estaciones.findMany()
     * 
     * // Get first 10 Estaciones
     * const estaciones = await prisma.estaciones.findMany({ take: 10 })
     * 
     * // Only select the `idEstacion`
     * const estacionesWithIdEstacionOnly = await prisma.estaciones.findMany({ select: { idEstacion: true } })
     * 
     */
    findMany<T extends estacionesFindManyArgs>(args?: SelectSubset<T, estacionesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$estacionesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Estaciones.
     * @param {estacionesCreateArgs} args - Arguments to create a Estaciones.
     * @example
     * // Create one Estaciones
     * const Estaciones = await prisma.estaciones.create({
     *   data: {
     *     // ... data to create a Estaciones
     *   }
     * })
     * 
     */
    create<T extends estacionesCreateArgs>(args: SelectSubset<T, estacionesCreateArgs<ExtArgs>>): Prisma__estacionesClient<$Result.GetResult<Prisma.$estacionesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Estaciones.
     * @param {estacionesCreateManyArgs} args - Arguments to create many Estaciones.
     * @example
     * // Create many Estaciones
     * const estaciones = await prisma.estaciones.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends estacionesCreateManyArgs>(args?: SelectSubset<T, estacionesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Estaciones.
     * @param {estacionesDeleteArgs} args - Arguments to delete one Estaciones.
     * @example
     * // Delete one Estaciones
     * const Estaciones = await prisma.estaciones.delete({
     *   where: {
     *     // ... filter to delete one Estaciones
     *   }
     * })
     * 
     */
    delete<T extends estacionesDeleteArgs>(args: SelectSubset<T, estacionesDeleteArgs<ExtArgs>>): Prisma__estacionesClient<$Result.GetResult<Prisma.$estacionesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Estaciones.
     * @param {estacionesUpdateArgs} args - Arguments to update one Estaciones.
     * @example
     * // Update one Estaciones
     * const estaciones = await prisma.estaciones.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends estacionesUpdateArgs>(args: SelectSubset<T, estacionesUpdateArgs<ExtArgs>>): Prisma__estacionesClient<$Result.GetResult<Prisma.$estacionesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Estaciones.
     * @param {estacionesDeleteManyArgs} args - Arguments to filter Estaciones to delete.
     * @example
     * // Delete a few Estaciones
     * const { count } = await prisma.estaciones.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends estacionesDeleteManyArgs>(args?: SelectSubset<T, estacionesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Estaciones.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {estacionesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Estaciones
     * const estaciones = await prisma.estaciones.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends estacionesUpdateManyArgs>(args: SelectSubset<T, estacionesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Estaciones.
     * @param {estacionesUpsertArgs} args - Arguments to update or create a Estaciones.
     * @example
     * // Update or create a Estaciones
     * const estaciones = await prisma.estaciones.upsert({
     *   create: {
     *     // ... data to create a Estaciones
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Estaciones we want to update
     *   }
     * })
     */
    upsert<T extends estacionesUpsertArgs>(args: SelectSubset<T, estacionesUpsertArgs<ExtArgs>>): Prisma__estacionesClient<$Result.GetResult<Prisma.$estacionesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Estaciones.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {estacionesCountArgs} args - Arguments to filter Estaciones to count.
     * @example
     * // Count the number of Estaciones
     * const count = await prisma.estaciones.count({
     *   where: {
     *     // ... the filter for the Estaciones we want to count
     *   }
     * })
    **/
    count<T extends estacionesCountArgs>(
      args?: Subset<T, estacionesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EstacionesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Estaciones.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EstacionesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EstacionesAggregateArgs>(args: Subset<T, EstacionesAggregateArgs>): Prisma.PrismaPromise<GetEstacionesAggregateType<T>>

    /**
     * Group by Estaciones.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {estacionesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends estacionesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: estacionesGroupByArgs['orderBy'] }
        : { orderBy?: estacionesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, estacionesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEstacionesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the estaciones model
   */
  readonly fields: estacionesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for estaciones.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__estacionesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    rutaestacion<T extends estaciones$rutaestacionArgs<ExtArgs> = {}>(args?: Subset<T, estaciones$rutaestacionArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$rutaestacionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    EstacionFin<T extends estaciones$EstacionFinArgs<ExtArgs> = {}>(args?: Subset<T, estaciones$EstacionFinArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$tramorutaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    EstacionInicio<T extends estaciones$EstacionInicioArgs<ExtArgs> = {}>(args?: Subset<T, estaciones$EstacionInicioArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$tramorutaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    trenrutaDestino<T extends estaciones$trenrutaDestinoArgs<ExtArgs> = {}>(args?: Subset<T, estaciones$trenrutaDestinoArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$trenrutaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the estaciones model
   */
  interface estacionesFieldRefs {
    readonly idEstacion: FieldRef<"estaciones", 'Int'>
    readonly NombreEstacion: FieldRef<"estaciones", 'String'>
    readonly lat: FieldRef<"estaciones", 'Decimal'>
    readonly lon: FieldRef<"estaciones", 'Decimal'>
    readonly Accesible: FieldRef<"estaciones", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * estaciones findUnique
   */
  export type estacionesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estaciones
     */
    select?: estacionesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the estaciones
     */
    omit?: estacionesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: estacionesInclude<ExtArgs> | null
    /**
     * Filter, which estaciones to fetch.
     */
    where: estacionesWhereUniqueInput
  }

  /**
   * estaciones findUniqueOrThrow
   */
  export type estacionesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estaciones
     */
    select?: estacionesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the estaciones
     */
    omit?: estacionesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: estacionesInclude<ExtArgs> | null
    /**
     * Filter, which estaciones to fetch.
     */
    where: estacionesWhereUniqueInput
  }

  /**
   * estaciones findFirst
   */
  export type estacionesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estaciones
     */
    select?: estacionesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the estaciones
     */
    omit?: estacionesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: estacionesInclude<ExtArgs> | null
    /**
     * Filter, which estaciones to fetch.
     */
    where?: estacionesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of estaciones to fetch.
     */
    orderBy?: estacionesOrderByWithRelationInput | estacionesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for estaciones.
     */
    cursor?: estacionesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` estaciones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` estaciones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of estaciones.
     */
    distinct?: EstacionesScalarFieldEnum | EstacionesScalarFieldEnum[]
  }

  /**
   * estaciones findFirstOrThrow
   */
  export type estacionesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estaciones
     */
    select?: estacionesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the estaciones
     */
    omit?: estacionesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: estacionesInclude<ExtArgs> | null
    /**
     * Filter, which estaciones to fetch.
     */
    where?: estacionesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of estaciones to fetch.
     */
    orderBy?: estacionesOrderByWithRelationInput | estacionesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for estaciones.
     */
    cursor?: estacionesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` estaciones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` estaciones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of estaciones.
     */
    distinct?: EstacionesScalarFieldEnum | EstacionesScalarFieldEnum[]
  }

  /**
   * estaciones findMany
   */
  export type estacionesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estaciones
     */
    select?: estacionesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the estaciones
     */
    omit?: estacionesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: estacionesInclude<ExtArgs> | null
    /**
     * Filter, which estaciones to fetch.
     */
    where?: estacionesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of estaciones to fetch.
     */
    orderBy?: estacionesOrderByWithRelationInput | estacionesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing estaciones.
     */
    cursor?: estacionesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` estaciones from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` estaciones.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of estaciones.
     */
    distinct?: EstacionesScalarFieldEnum | EstacionesScalarFieldEnum[]
  }

  /**
   * estaciones create
   */
  export type estacionesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estaciones
     */
    select?: estacionesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the estaciones
     */
    omit?: estacionesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: estacionesInclude<ExtArgs> | null
    /**
     * The data needed to create a estaciones.
     */
    data: XOR<estacionesCreateInput, estacionesUncheckedCreateInput>
  }

  /**
   * estaciones createMany
   */
  export type estacionesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many estaciones.
     */
    data: estacionesCreateManyInput | estacionesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * estaciones update
   */
  export type estacionesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estaciones
     */
    select?: estacionesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the estaciones
     */
    omit?: estacionesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: estacionesInclude<ExtArgs> | null
    /**
     * The data needed to update a estaciones.
     */
    data: XOR<estacionesUpdateInput, estacionesUncheckedUpdateInput>
    /**
     * Choose, which estaciones to update.
     */
    where: estacionesWhereUniqueInput
  }

  /**
   * estaciones updateMany
   */
  export type estacionesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update estaciones.
     */
    data: XOR<estacionesUpdateManyMutationInput, estacionesUncheckedUpdateManyInput>
    /**
     * Filter which estaciones to update
     */
    where?: estacionesWhereInput
    /**
     * Limit how many estaciones to update.
     */
    limit?: number
  }

  /**
   * estaciones upsert
   */
  export type estacionesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estaciones
     */
    select?: estacionesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the estaciones
     */
    omit?: estacionesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: estacionesInclude<ExtArgs> | null
    /**
     * The filter to search for the estaciones to update in case it exists.
     */
    where: estacionesWhereUniqueInput
    /**
     * In case the estaciones found by the `where` argument doesn't exist, create a new estaciones with this data.
     */
    create: XOR<estacionesCreateInput, estacionesUncheckedCreateInput>
    /**
     * In case the estaciones was found with the provided `where` argument, update it with this data.
     */
    update: XOR<estacionesUpdateInput, estacionesUncheckedUpdateInput>
  }

  /**
   * estaciones delete
   */
  export type estacionesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estaciones
     */
    select?: estacionesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the estaciones
     */
    omit?: estacionesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: estacionesInclude<ExtArgs> | null
    /**
     * Filter which estaciones to delete.
     */
    where: estacionesWhereUniqueInput
  }

  /**
   * estaciones deleteMany
   */
  export type estacionesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which estaciones to delete
     */
    where?: estacionesWhereInput
    /**
     * Limit how many estaciones to delete.
     */
    limit?: number
  }

  /**
   * estaciones.rutaestacion
   */
  export type estaciones$rutaestacionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutaestacion
     */
    select?: rutaestacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutaestacion
     */
    omit?: rutaestacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutaestacionInclude<ExtArgs> | null
    where?: rutaestacionWhereInput
    orderBy?: rutaestacionOrderByWithRelationInput | rutaestacionOrderByWithRelationInput[]
    cursor?: rutaestacionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RutaestacionScalarFieldEnum | RutaestacionScalarFieldEnum[]
  }

  /**
   * estaciones.EstacionFin
   */
  export type estaciones$EstacionFinArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramoruta
     */
    select?: tramorutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramoruta
     */
    omit?: tramorutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tramorutaInclude<ExtArgs> | null
    where?: tramorutaWhereInput
    orderBy?: tramorutaOrderByWithRelationInput | tramorutaOrderByWithRelationInput[]
    cursor?: tramorutaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TramorutaScalarFieldEnum | TramorutaScalarFieldEnum[]
  }

  /**
   * estaciones.EstacionInicio
   */
  export type estaciones$EstacionInicioArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramoruta
     */
    select?: tramorutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramoruta
     */
    omit?: tramorutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tramorutaInclude<ExtArgs> | null
    where?: tramorutaWhereInput
    orderBy?: tramorutaOrderByWithRelationInput | tramorutaOrderByWithRelationInput[]
    cursor?: tramorutaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TramorutaScalarFieldEnum | TramorutaScalarFieldEnum[]
  }

  /**
   * estaciones.trenrutaDestino
   */
  export type estaciones$trenrutaDestinoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenruta
     */
    select?: trenrutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenruta
     */
    omit?: trenrutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenrutaInclude<ExtArgs> | null
    where?: trenrutaWhereInput
    orderBy?: trenrutaOrderByWithRelationInput | trenrutaOrderByWithRelationInput[]
    cursor?: trenrutaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TrenrutaScalarFieldEnum | TrenrutaScalarFieldEnum[]
  }

  /**
   * estaciones without action
   */
  export type estacionesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estaciones
     */
    select?: estacionesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the estaciones
     */
    omit?: estacionesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: estacionesInclude<ExtArgs> | null
  }


  /**
   * Model eventos
   */

  export type AggregateEventos = {
    _count: EventosCountAggregateOutputType | null
    _avg: EventosAvgAggregateOutputType | null
    _sum: EventosSumAggregateOutputType | null
    _min: EventosMinAggregateOutputType | null
    _max: EventosMaxAggregateOutputType | null
  }

  export type EventosAvgAggregateOutputType = {
    idEventos: number | null
    severidad: number | null
    factorRetraso: Decimal | null
  }

  export type EventosSumAggregateOutputType = {
    idEventos: number | null
    severidad: number | null
    factorRetraso: Decimal | null
  }

  export type EventosMinAggregateOutputType = {
    idEventos: number | null
    tipo: string | null
    descripcion: string | null
    fechainicio: Date | null
    fechafin: Date | null
    severidad: number | null
    factorRetraso: Decimal | null
  }

  export type EventosMaxAggregateOutputType = {
    idEventos: number | null
    tipo: string | null
    descripcion: string | null
    fechainicio: Date | null
    fechafin: Date | null
    severidad: number | null
    factorRetraso: Decimal | null
  }

  export type EventosCountAggregateOutputType = {
    idEventos: number
    tipo: number
    descripcion: number
    fechainicio: number
    fechafin: number
    severidad: number
    factorRetraso: number
    _all: number
  }


  export type EventosAvgAggregateInputType = {
    idEventos?: true
    severidad?: true
    factorRetraso?: true
  }

  export type EventosSumAggregateInputType = {
    idEventos?: true
    severidad?: true
    factorRetraso?: true
  }

  export type EventosMinAggregateInputType = {
    idEventos?: true
    tipo?: true
    descripcion?: true
    fechainicio?: true
    fechafin?: true
    severidad?: true
    factorRetraso?: true
  }

  export type EventosMaxAggregateInputType = {
    idEventos?: true
    tipo?: true
    descripcion?: true
    fechainicio?: true
    fechafin?: true
    severidad?: true
    factorRetraso?: true
  }

  export type EventosCountAggregateInputType = {
    idEventos?: true
    tipo?: true
    descripcion?: true
    fechainicio?: true
    fechafin?: true
    severidad?: true
    factorRetraso?: true
    _all?: true
  }

  export type EventosAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which eventos to aggregate.
     */
    where?: eventosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of eventos to fetch.
     */
    orderBy?: eventosOrderByWithRelationInput | eventosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: eventosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` eventos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` eventos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned eventos
    **/
    _count?: true | EventosCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: EventosAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: EventosSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EventosMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EventosMaxAggregateInputType
  }

  export type GetEventosAggregateType<T extends EventosAggregateArgs> = {
        [P in keyof T & keyof AggregateEventos]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEventos[P]>
      : GetScalarType<T[P], AggregateEventos[P]>
  }




  export type eventosGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: eventosWhereInput
    orderBy?: eventosOrderByWithAggregationInput | eventosOrderByWithAggregationInput[]
    by: EventosScalarFieldEnum[] | EventosScalarFieldEnum
    having?: eventosScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EventosCountAggregateInputType | true
    _avg?: EventosAvgAggregateInputType
    _sum?: EventosSumAggregateInputType
    _min?: EventosMinAggregateInputType
    _max?: EventosMaxAggregateInputType
  }

  export type EventosGroupByOutputType = {
    idEventos: number
    tipo: string
    descripcion: string | null
    fechainicio: Date
    fechafin: Date | null
    severidad: number
    factorRetraso: Decimal | null
    _count: EventosCountAggregateOutputType | null
    _avg: EventosAvgAggregateOutputType | null
    _sum: EventosSumAggregateOutputType | null
    _min: EventosMinAggregateOutputType | null
    _max: EventosMaxAggregateOutputType | null
  }

  type GetEventosGroupByPayload<T extends eventosGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EventosGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EventosGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EventosGroupByOutputType[P]>
            : GetScalarType<T[P], EventosGroupByOutputType[P]>
        }
      >
    >


  export type eventosSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idEventos?: boolean
    tipo?: boolean
    descripcion?: boolean
    fechainicio?: boolean
    fechafin?: boolean
    severidad?: boolean
    factorRetraso?: boolean
    eventotramo?: boolean | eventos$eventotramoArgs<ExtArgs>
    _count?: boolean | EventosCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["eventos"]>



  export type eventosSelectScalar = {
    idEventos?: boolean
    tipo?: boolean
    descripcion?: boolean
    fechainicio?: boolean
    fechafin?: boolean
    severidad?: boolean
    factorRetraso?: boolean
  }

  export type eventosOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"idEventos" | "tipo" | "descripcion" | "fechainicio" | "fechafin" | "severidad" | "factorRetraso", ExtArgs["result"]["eventos"]>
  export type eventosInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    eventotramo?: boolean | eventos$eventotramoArgs<ExtArgs>
    _count?: boolean | EventosCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $eventosPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "eventos"
    objects: {
      eventotramo: Prisma.$eventotramoPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      idEventos: number
      tipo: string
      descripcion: string | null
      fechainicio: Date
      fechafin: Date | null
      severidad: number
      factorRetraso: Prisma.Decimal | null
    }, ExtArgs["result"]["eventos"]>
    composites: {}
  }

  type eventosGetPayload<S extends boolean | null | undefined | eventosDefaultArgs> = $Result.GetResult<Prisma.$eventosPayload, S>

  type eventosCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<eventosFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EventosCountAggregateInputType | true
    }

  export interface eventosDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['eventos'], meta: { name: 'eventos' } }
    /**
     * Find zero or one Eventos that matches the filter.
     * @param {eventosFindUniqueArgs} args - Arguments to find a Eventos
     * @example
     * // Get one Eventos
     * const eventos = await prisma.eventos.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends eventosFindUniqueArgs>(args: SelectSubset<T, eventosFindUniqueArgs<ExtArgs>>): Prisma__eventosClient<$Result.GetResult<Prisma.$eventosPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Eventos that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {eventosFindUniqueOrThrowArgs} args - Arguments to find a Eventos
     * @example
     * // Get one Eventos
     * const eventos = await prisma.eventos.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends eventosFindUniqueOrThrowArgs>(args: SelectSubset<T, eventosFindUniqueOrThrowArgs<ExtArgs>>): Prisma__eventosClient<$Result.GetResult<Prisma.$eventosPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Eventos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {eventosFindFirstArgs} args - Arguments to find a Eventos
     * @example
     * // Get one Eventos
     * const eventos = await prisma.eventos.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends eventosFindFirstArgs>(args?: SelectSubset<T, eventosFindFirstArgs<ExtArgs>>): Prisma__eventosClient<$Result.GetResult<Prisma.$eventosPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Eventos that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {eventosFindFirstOrThrowArgs} args - Arguments to find a Eventos
     * @example
     * // Get one Eventos
     * const eventos = await prisma.eventos.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends eventosFindFirstOrThrowArgs>(args?: SelectSubset<T, eventosFindFirstOrThrowArgs<ExtArgs>>): Prisma__eventosClient<$Result.GetResult<Prisma.$eventosPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Eventos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {eventosFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Eventos
     * const eventos = await prisma.eventos.findMany()
     * 
     * // Get first 10 Eventos
     * const eventos = await prisma.eventos.findMany({ take: 10 })
     * 
     * // Only select the `idEventos`
     * const eventosWithIdEventosOnly = await prisma.eventos.findMany({ select: { idEventos: true } })
     * 
     */
    findMany<T extends eventosFindManyArgs>(args?: SelectSubset<T, eventosFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$eventosPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Eventos.
     * @param {eventosCreateArgs} args - Arguments to create a Eventos.
     * @example
     * // Create one Eventos
     * const Eventos = await prisma.eventos.create({
     *   data: {
     *     // ... data to create a Eventos
     *   }
     * })
     * 
     */
    create<T extends eventosCreateArgs>(args: SelectSubset<T, eventosCreateArgs<ExtArgs>>): Prisma__eventosClient<$Result.GetResult<Prisma.$eventosPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Eventos.
     * @param {eventosCreateManyArgs} args - Arguments to create many Eventos.
     * @example
     * // Create many Eventos
     * const eventos = await prisma.eventos.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends eventosCreateManyArgs>(args?: SelectSubset<T, eventosCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Eventos.
     * @param {eventosDeleteArgs} args - Arguments to delete one Eventos.
     * @example
     * // Delete one Eventos
     * const Eventos = await prisma.eventos.delete({
     *   where: {
     *     // ... filter to delete one Eventos
     *   }
     * })
     * 
     */
    delete<T extends eventosDeleteArgs>(args: SelectSubset<T, eventosDeleteArgs<ExtArgs>>): Prisma__eventosClient<$Result.GetResult<Prisma.$eventosPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Eventos.
     * @param {eventosUpdateArgs} args - Arguments to update one Eventos.
     * @example
     * // Update one Eventos
     * const eventos = await prisma.eventos.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends eventosUpdateArgs>(args: SelectSubset<T, eventosUpdateArgs<ExtArgs>>): Prisma__eventosClient<$Result.GetResult<Prisma.$eventosPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Eventos.
     * @param {eventosDeleteManyArgs} args - Arguments to filter Eventos to delete.
     * @example
     * // Delete a few Eventos
     * const { count } = await prisma.eventos.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends eventosDeleteManyArgs>(args?: SelectSubset<T, eventosDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Eventos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {eventosUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Eventos
     * const eventos = await prisma.eventos.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends eventosUpdateManyArgs>(args: SelectSubset<T, eventosUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Eventos.
     * @param {eventosUpsertArgs} args - Arguments to update or create a Eventos.
     * @example
     * // Update or create a Eventos
     * const eventos = await prisma.eventos.upsert({
     *   create: {
     *     // ... data to create a Eventos
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Eventos we want to update
     *   }
     * })
     */
    upsert<T extends eventosUpsertArgs>(args: SelectSubset<T, eventosUpsertArgs<ExtArgs>>): Prisma__eventosClient<$Result.GetResult<Prisma.$eventosPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Eventos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {eventosCountArgs} args - Arguments to filter Eventos to count.
     * @example
     * // Count the number of Eventos
     * const count = await prisma.eventos.count({
     *   where: {
     *     // ... the filter for the Eventos we want to count
     *   }
     * })
    **/
    count<T extends eventosCountArgs>(
      args?: Subset<T, eventosCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EventosCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Eventos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventosAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EventosAggregateArgs>(args: Subset<T, EventosAggregateArgs>): Prisma.PrismaPromise<GetEventosAggregateType<T>>

    /**
     * Group by Eventos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {eventosGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends eventosGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: eventosGroupByArgs['orderBy'] }
        : { orderBy?: eventosGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, eventosGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEventosGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the eventos model
   */
  readonly fields: eventosFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for eventos.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__eventosClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    eventotramo<T extends eventos$eventotramoArgs<ExtArgs> = {}>(args?: Subset<T, eventos$eventotramoArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$eventotramoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the eventos model
   */
  interface eventosFieldRefs {
    readonly idEventos: FieldRef<"eventos", 'Int'>
    readonly tipo: FieldRef<"eventos", 'String'>
    readonly descripcion: FieldRef<"eventos", 'String'>
    readonly fechainicio: FieldRef<"eventos", 'DateTime'>
    readonly fechafin: FieldRef<"eventos", 'DateTime'>
    readonly severidad: FieldRef<"eventos", 'Int'>
    readonly factorRetraso: FieldRef<"eventos", 'Decimal'>
  }
    

  // Custom InputTypes
  /**
   * eventos findUnique
   */
  export type eventosFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventos
     */
    select?: eventosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventos
     */
    omit?: eventosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventosInclude<ExtArgs> | null
    /**
     * Filter, which eventos to fetch.
     */
    where: eventosWhereUniqueInput
  }

  /**
   * eventos findUniqueOrThrow
   */
  export type eventosFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventos
     */
    select?: eventosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventos
     */
    omit?: eventosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventosInclude<ExtArgs> | null
    /**
     * Filter, which eventos to fetch.
     */
    where: eventosWhereUniqueInput
  }

  /**
   * eventos findFirst
   */
  export type eventosFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventos
     */
    select?: eventosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventos
     */
    omit?: eventosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventosInclude<ExtArgs> | null
    /**
     * Filter, which eventos to fetch.
     */
    where?: eventosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of eventos to fetch.
     */
    orderBy?: eventosOrderByWithRelationInput | eventosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for eventos.
     */
    cursor?: eventosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` eventos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` eventos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of eventos.
     */
    distinct?: EventosScalarFieldEnum | EventosScalarFieldEnum[]
  }

  /**
   * eventos findFirstOrThrow
   */
  export type eventosFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventos
     */
    select?: eventosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventos
     */
    omit?: eventosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventosInclude<ExtArgs> | null
    /**
     * Filter, which eventos to fetch.
     */
    where?: eventosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of eventos to fetch.
     */
    orderBy?: eventosOrderByWithRelationInput | eventosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for eventos.
     */
    cursor?: eventosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` eventos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` eventos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of eventos.
     */
    distinct?: EventosScalarFieldEnum | EventosScalarFieldEnum[]
  }

  /**
   * eventos findMany
   */
  export type eventosFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventos
     */
    select?: eventosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventos
     */
    omit?: eventosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventosInclude<ExtArgs> | null
    /**
     * Filter, which eventos to fetch.
     */
    where?: eventosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of eventos to fetch.
     */
    orderBy?: eventosOrderByWithRelationInput | eventosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing eventos.
     */
    cursor?: eventosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` eventos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` eventos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of eventos.
     */
    distinct?: EventosScalarFieldEnum | EventosScalarFieldEnum[]
  }

  /**
   * eventos create
   */
  export type eventosCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventos
     */
    select?: eventosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventos
     */
    omit?: eventosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventosInclude<ExtArgs> | null
    /**
     * The data needed to create a eventos.
     */
    data: XOR<eventosCreateInput, eventosUncheckedCreateInput>
  }

  /**
   * eventos createMany
   */
  export type eventosCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many eventos.
     */
    data: eventosCreateManyInput | eventosCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * eventos update
   */
  export type eventosUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventos
     */
    select?: eventosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventos
     */
    omit?: eventosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventosInclude<ExtArgs> | null
    /**
     * The data needed to update a eventos.
     */
    data: XOR<eventosUpdateInput, eventosUncheckedUpdateInput>
    /**
     * Choose, which eventos to update.
     */
    where: eventosWhereUniqueInput
  }

  /**
   * eventos updateMany
   */
  export type eventosUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update eventos.
     */
    data: XOR<eventosUpdateManyMutationInput, eventosUncheckedUpdateManyInput>
    /**
     * Filter which eventos to update
     */
    where?: eventosWhereInput
    /**
     * Limit how many eventos to update.
     */
    limit?: number
  }

  /**
   * eventos upsert
   */
  export type eventosUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventos
     */
    select?: eventosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventos
     */
    omit?: eventosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventosInclude<ExtArgs> | null
    /**
     * The filter to search for the eventos to update in case it exists.
     */
    where: eventosWhereUniqueInput
    /**
     * In case the eventos found by the `where` argument doesn't exist, create a new eventos with this data.
     */
    create: XOR<eventosCreateInput, eventosUncheckedCreateInput>
    /**
     * In case the eventos was found with the provided `where` argument, update it with this data.
     */
    update: XOR<eventosUpdateInput, eventosUncheckedUpdateInput>
  }

  /**
   * eventos delete
   */
  export type eventosDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventos
     */
    select?: eventosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventos
     */
    omit?: eventosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventosInclude<ExtArgs> | null
    /**
     * Filter which eventos to delete.
     */
    where: eventosWhereUniqueInput
  }

  /**
   * eventos deleteMany
   */
  export type eventosDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which eventos to delete
     */
    where?: eventosWhereInput
    /**
     * Limit how many eventos to delete.
     */
    limit?: number
  }

  /**
   * eventos.eventotramo
   */
  export type eventos$eventotramoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventotramo
     */
    select?: eventotramoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventotramo
     */
    omit?: eventotramoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventotramoInclude<ExtArgs> | null
    where?: eventotramoWhereInput
    orderBy?: eventotramoOrderByWithRelationInput | eventotramoOrderByWithRelationInput[]
    cursor?: eventotramoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EventotramoScalarFieldEnum | EventotramoScalarFieldEnum[]
  }

  /**
   * eventos without action
   */
  export type eventosDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventos
     */
    select?: eventosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventos
     */
    omit?: eventosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventosInclude<ExtArgs> | null
  }


  /**
   * Model eventotramo
   */

  export type AggregateEventotramo = {
    _count: EventotramoCountAggregateOutputType | null
    _avg: EventotramoAvgAggregateOutputType | null
    _sum: EventotramoSumAggregateOutputType | null
    _min: EventotramoMinAggregateOutputType | null
    _max: EventotramoMaxAggregateOutputType | null
  }

  export type EventotramoAvgAggregateOutputType = {
    idEventoTramo: number | null
    idEvento: number | null
    idTramo: number | null
  }

  export type EventotramoSumAggregateOutputType = {
    idEventoTramo: number | null
    idEvento: number | null
    idTramo: number | null
  }

  export type EventotramoMinAggregateOutputType = {
    idEventoTramo: number | null
    idEvento: number | null
    idTramo: number | null
    bloqueaPaso: boolean | null
  }

  export type EventotramoMaxAggregateOutputType = {
    idEventoTramo: number | null
    idEvento: number | null
    idTramo: number | null
    bloqueaPaso: boolean | null
  }

  export type EventotramoCountAggregateOutputType = {
    idEventoTramo: number
    idEvento: number
    idTramo: number
    bloqueaPaso: number
    _all: number
  }


  export type EventotramoAvgAggregateInputType = {
    idEventoTramo?: true
    idEvento?: true
    idTramo?: true
  }

  export type EventotramoSumAggregateInputType = {
    idEventoTramo?: true
    idEvento?: true
    idTramo?: true
  }

  export type EventotramoMinAggregateInputType = {
    idEventoTramo?: true
    idEvento?: true
    idTramo?: true
    bloqueaPaso?: true
  }

  export type EventotramoMaxAggregateInputType = {
    idEventoTramo?: true
    idEvento?: true
    idTramo?: true
    bloqueaPaso?: true
  }

  export type EventotramoCountAggregateInputType = {
    idEventoTramo?: true
    idEvento?: true
    idTramo?: true
    bloqueaPaso?: true
    _all?: true
  }

  export type EventotramoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which eventotramo to aggregate.
     */
    where?: eventotramoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of eventotramos to fetch.
     */
    orderBy?: eventotramoOrderByWithRelationInput | eventotramoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: eventotramoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` eventotramos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` eventotramos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned eventotramos
    **/
    _count?: true | EventotramoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: EventotramoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: EventotramoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EventotramoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EventotramoMaxAggregateInputType
  }

  export type GetEventotramoAggregateType<T extends EventotramoAggregateArgs> = {
        [P in keyof T & keyof AggregateEventotramo]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEventotramo[P]>
      : GetScalarType<T[P], AggregateEventotramo[P]>
  }




  export type eventotramoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: eventotramoWhereInput
    orderBy?: eventotramoOrderByWithAggregationInput | eventotramoOrderByWithAggregationInput[]
    by: EventotramoScalarFieldEnum[] | EventotramoScalarFieldEnum
    having?: eventotramoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EventotramoCountAggregateInputType | true
    _avg?: EventotramoAvgAggregateInputType
    _sum?: EventotramoSumAggregateInputType
    _min?: EventotramoMinAggregateInputType
    _max?: EventotramoMaxAggregateInputType
  }

  export type EventotramoGroupByOutputType = {
    idEventoTramo: number
    idEvento: number
    idTramo: number
    bloqueaPaso: boolean
    _count: EventotramoCountAggregateOutputType | null
    _avg: EventotramoAvgAggregateOutputType | null
    _sum: EventotramoSumAggregateOutputType | null
    _min: EventotramoMinAggregateOutputType | null
    _max: EventotramoMaxAggregateOutputType | null
  }

  type GetEventotramoGroupByPayload<T extends eventotramoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EventotramoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EventotramoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EventotramoGroupByOutputType[P]>
            : GetScalarType<T[P], EventotramoGroupByOutputType[P]>
        }
      >
    >


  export type eventotramoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idEventoTramo?: boolean
    idEvento?: boolean
    idTramo?: boolean
    bloqueaPaso?: boolean
    eventos?: boolean | eventosDefaultArgs<ExtArgs>
    tramoruta?: boolean | tramorutaDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["eventotramo"]>



  export type eventotramoSelectScalar = {
    idEventoTramo?: boolean
    idEvento?: boolean
    idTramo?: boolean
    bloqueaPaso?: boolean
  }

  export type eventotramoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"idEventoTramo" | "idEvento" | "idTramo" | "bloqueaPaso", ExtArgs["result"]["eventotramo"]>
  export type eventotramoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    eventos?: boolean | eventosDefaultArgs<ExtArgs>
    tramoruta?: boolean | tramorutaDefaultArgs<ExtArgs>
  }

  export type $eventotramoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "eventotramo"
    objects: {
      eventos: Prisma.$eventosPayload<ExtArgs>
      tramoruta: Prisma.$tramorutaPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      idEventoTramo: number
      idEvento: number
      idTramo: number
      bloqueaPaso: boolean
    }, ExtArgs["result"]["eventotramo"]>
    composites: {}
  }

  type eventotramoGetPayload<S extends boolean | null | undefined | eventotramoDefaultArgs> = $Result.GetResult<Prisma.$eventotramoPayload, S>

  type eventotramoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<eventotramoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EventotramoCountAggregateInputType | true
    }

  export interface eventotramoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['eventotramo'], meta: { name: 'eventotramo' } }
    /**
     * Find zero or one Eventotramo that matches the filter.
     * @param {eventotramoFindUniqueArgs} args - Arguments to find a Eventotramo
     * @example
     * // Get one Eventotramo
     * const eventotramo = await prisma.eventotramo.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends eventotramoFindUniqueArgs>(args: SelectSubset<T, eventotramoFindUniqueArgs<ExtArgs>>): Prisma__eventotramoClient<$Result.GetResult<Prisma.$eventotramoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Eventotramo that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {eventotramoFindUniqueOrThrowArgs} args - Arguments to find a Eventotramo
     * @example
     * // Get one Eventotramo
     * const eventotramo = await prisma.eventotramo.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends eventotramoFindUniqueOrThrowArgs>(args: SelectSubset<T, eventotramoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__eventotramoClient<$Result.GetResult<Prisma.$eventotramoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Eventotramo that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {eventotramoFindFirstArgs} args - Arguments to find a Eventotramo
     * @example
     * // Get one Eventotramo
     * const eventotramo = await prisma.eventotramo.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends eventotramoFindFirstArgs>(args?: SelectSubset<T, eventotramoFindFirstArgs<ExtArgs>>): Prisma__eventotramoClient<$Result.GetResult<Prisma.$eventotramoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Eventotramo that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {eventotramoFindFirstOrThrowArgs} args - Arguments to find a Eventotramo
     * @example
     * // Get one Eventotramo
     * const eventotramo = await prisma.eventotramo.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends eventotramoFindFirstOrThrowArgs>(args?: SelectSubset<T, eventotramoFindFirstOrThrowArgs<ExtArgs>>): Prisma__eventotramoClient<$Result.GetResult<Prisma.$eventotramoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Eventotramos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {eventotramoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Eventotramos
     * const eventotramos = await prisma.eventotramo.findMany()
     * 
     * // Get first 10 Eventotramos
     * const eventotramos = await prisma.eventotramo.findMany({ take: 10 })
     * 
     * // Only select the `idEventoTramo`
     * const eventotramoWithIdEventoTramoOnly = await prisma.eventotramo.findMany({ select: { idEventoTramo: true } })
     * 
     */
    findMany<T extends eventotramoFindManyArgs>(args?: SelectSubset<T, eventotramoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$eventotramoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Eventotramo.
     * @param {eventotramoCreateArgs} args - Arguments to create a Eventotramo.
     * @example
     * // Create one Eventotramo
     * const Eventotramo = await prisma.eventotramo.create({
     *   data: {
     *     // ... data to create a Eventotramo
     *   }
     * })
     * 
     */
    create<T extends eventotramoCreateArgs>(args: SelectSubset<T, eventotramoCreateArgs<ExtArgs>>): Prisma__eventotramoClient<$Result.GetResult<Prisma.$eventotramoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Eventotramos.
     * @param {eventotramoCreateManyArgs} args - Arguments to create many Eventotramos.
     * @example
     * // Create many Eventotramos
     * const eventotramo = await prisma.eventotramo.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends eventotramoCreateManyArgs>(args?: SelectSubset<T, eventotramoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Eventotramo.
     * @param {eventotramoDeleteArgs} args - Arguments to delete one Eventotramo.
     * @example
     * // Delete one Eventotramo
     * const Eventotramo = await prisma.eventotramo.delete({
     *   where: {
     *     // ... filter to delete one Eventotramo
     *   }
     * })
     * 
     */
    delete<T extends eventotramoDeleteArgs>(args: SelectSubset<T, eventotramoDeleteArgs<ExtArgs>>): Prisma__eventotramoClient<$Result.GetResult<Prisma.$eventotramoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Eventotramo.
     * @param {eventotramoUpdateArgs} args - Arguments to update one Eventotramo.
     * @example
     * // Update one Eventotramo
     * const eventotramo = await prisma.eventotramo.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends eventotramoUpdateArgs>(args: SelectSubset<T, eventotramoUpdateArgs<ExtArgs>>): Prisma__eventotramoClient<$Result.GetResult<Prisma.$eventotramoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Eventotramos.
     * @param {eventotramoDeleteManyArgs} args - Arguments to filter Eventotramos to delete.
     * @example
     * // Delete a few Eventotramos
     * const { count } = await prisma.eventotramo.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends eventotramoDeleteManyArgs>(args?: SelectSubset<T, eventotramoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Eventotramos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {eventotramoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Eventotramos
     * const eventotramo = await prisma.eventotramo.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends eventotramoUpdateManyArgs>(args: SelectSubset<T, eventotramoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Eventotramo.
     * @param {eventotramoUpsertArgs} args - Arguments to update or create a Eventotramo.
     * @example
     * // Update or create a Eventotramo
     * const eventotramo = await prisma.eventotramo.upsert({
     *   create: {
     *     // ... data to create a Eventotramo
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Eventotramo we want to update
     *   }
     * })
     */
    upsert<T extends eventotramoUpsertArgs>(args: SelectSubset<T, eventotramoUpsertArgs<ExtArgs>>): Prisma__eventotramoClient<$Result.GetResult<Prisma.$eventotramoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Eventotramos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {eventotramoCountArgs} args - Arguments to filter Eventotramos to count.
     * @example
     * // Count the number of Eventotramos
     * const count = await prisma.eventotramo.count({
     *   where: {
     *     // ... the filter for the Eventotramos we want to count
     *   }
     * })
    **/
    count<T extends eventotramoCountArgs>(
      args?: Subset<T, eventotramoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EventotramoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Eventotramo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventotramoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EventotramoAggregateArgs>(args: Subset<T, EventotramoAggregateArgs>): Prisma.PrismaPromise<GetEventotramoAggregateType<T>>

    /**
     * Group by Eventotramo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {eventotramoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends eventotramoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: eventotramoGroupByArgs['orderBy'] }
        : { orderBy?: eventotramoGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, eventotramoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEventotramoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the eventotramo model
   */
  readonly fields: eventotramoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for eventotramo.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__eventotramoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    eventos<T extends eventosDefaultArgs<ExtArgs> = {}>(args?: Subset<T, eventosDefaultArgs<ExtArgs>>): Prisma__eventosClient<$Result.GetResult<Prisma.$eventosPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    tramoruta<T extends tramorutaDefaultArgs<ExtArgs> = {}>(args?: Subset<T, tramorutaDefaultArgs<ExtArgs>>): Prisma__tramorutaClient<$Result.GetResult<Prisma.$tramorutaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the eventotramo model
   */
  interface eventotramoFieldRefs {
    readonly idEventoTramo: FieldRef<"eventotramo", 'Int'>
    readonly idEvento: FieldRef<"eventotramo", 'Int'>
    readonly idTramo: FieldRef<"eventotramo", 'Int'>
    readonly bloqueaPaso: FieldRef<"eventotramo", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * eventotramo findUnique
   */
  export type eventotramoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventotramo
     */
    select?: eventotramoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventotramo
     */
    omit?: eventotramoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventotramoInclude<ExtArgs> | null
    /**
     * Filter, which eventotramo to fetch.
     */
    where: eventotramoWhereUniqueInput
  }

  /**
   * eventotramo findUniqueOrThrow
   */
  export type eventotramoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventotramo
     */
    select?: eventotramoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventotramo
     */
    omit?: eventotramoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventotramoInclude<ExtArgs> | null
    /**
     * Filter, which eventotramo to fetch.
     */
    where: eventotramoWhereUniqueInput
  }

  /**
   * eventotramo findFirst
   */
  export type eventotramoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventotramo
     */
    select?: eventotramoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventotramo
     */
    omit?: eventotramoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventotramoInclude<ExtArgs> | null
    /**
     * Filter, which eventotramo to fetch.
     */
    where?: eventotramoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of eventotramos to fetch.
     */
    orderBy?: eventotramoOrderByWithRelationInput | eventotramoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for eventotramos.
     */
    cursor?: eventotramoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` eventotramos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` eventotramos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of eventotramos.
     */
    distinct?: EventotramoScalarFieldEnum | EventotramoScalarFieldEnum[]
  }

  /**
   * eventotramo findFirstOrThrow
   */
  export type eventotramoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventotramo
     */
    select?: eventotramoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventotramo
     */
    omit?: eventotramoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventotramoInclude<ExtArgs> | null
    /**
     * Filter, which eventotramo to fetch.
     */
    where?: eventotramoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of eventotramos to fetch.
     */
    orderBy?: eventotramoOrderByWithRelationInput | eventotramoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for eventotramos.
     */
    cursor?: eventotramoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` eventotramos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` eventotramos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of eventotramos.
     */
    distinct?: EventotramoScalarFieldEnum | EventotramoScalarFieldEnum[]
  }

  /**
   * eventotramo findMany
   */
  export type eventotramoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventotramo
     */
    select?: eventotramoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventotramo
     */
    omit?: eventotramoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventotramoInclude<ExtArgs> | null
    /**
     * Filter, which eventotramos to fetch.
     */
    where?: eventotramoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of eventotramos to fetch.
     */
    orderBy?: eventotramoOrderByWithRelationInput | eventotramoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing eventotramos.
     */
    cursor?: eventotramoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` eventotramos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` eventotramos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of eventotramos.
     */
    distinct?: EventotramoScalarFieldEnum | EventotramoScalarFieldEnum[]
  }

  /**
   * eventotramo create
   */
  export type eventotramoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventotramo
     */
    select?: eventotramoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventotramo
     */
    omit?: eventotramoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventotramoInclude<ExtArgs> | null
    /**
     * The data needed to create a eventotramo.
     */
    data: XOR<eventotramoCreateInput, eventotramoUncheckedCreateInput>
  }

  /**
   * eventotramo createMany
   */
  export type eventotramoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many eventotramos.
     */
    data: eventotramoCreateManyInput | eventotramoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * eventotramo update
   */
  export type eventotramoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventotramo
     */
    select?: eventotramoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventotramo
     */
    omit?: eventotramoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventotramoInclude<ExtArgs> | null
    /**
     * The data needed to update a eventotramo.
     */
    data: XOR<eventotramoUpdateInput, eventotramoUncheckedUpdateInput>
    /**
     * Choose, which eventotramo to update.
     */
    where: eventotramoWhereUniqueInput
  }

  /**
   * eventotramo updateMany
   */
  export type eventotramoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update eventotramos.
     */
    data: XOR<eventotramoUpdateManyMutationInput, eventotramoUncheckedUpdateManyInput>
    /**
     * Filter which eventotramos to update
     */
    where?: eventotramoWhereInput
    /**
     * Limit how many eventotramos to update.
     */
    limit?: number
  }

  /**
   * eventotramo upsert
   */
  export type eventotramoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventotramo
     */
    select?: eventotramoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventotramo
     */
    omit?: eventotramoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventotramoInclude<ExtArgs> | null
    /**
     * The filter to search for the eventotramo to update in case it exists.
     */
    where: eventotramoWhereUniqueInput
    /**
     * In case the eventotramo found by the `where` argument doesn't exist, create a new eventotramo with this data.
     */
    create: XOR<eventotramoCreateInput, eventotramoUncheckedCreateInput>
    /**
     * In case the eventotramo was found with the provided `where` argument, update it with this data.
     */
    update: XOR<eventotramoUpdateInput, eventotramoUncheckedUpdateInput>
  }

  /**
   * eventotramo delete
   */
  export type eventotramoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventotramo
     */
    select?: eventotramoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventotramo
     */
    omit?: eventotramoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventotramoInclude<ExtArgs> | null
    /**
     * Filter which eventotramo to delete.
     */
    where: eventotramoWhereUniqueInput
  }

  /**
   * eventotramo deleteMany
   */
  export type eventotramoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which eventotramos to delete
     */
    where?: eventotramoWhereInput
    /**
     * Limit how many eventotramos to delete.
     */
    limit?: number
  }

  /**
   * eventotramo without action
   */
  export type eventotramoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventotramo
     */
    select?: eventotramoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventotramo
     */
    omit?: eventotramoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventotramoInclude<ExtArgs> | null
  }


  /**
   * Model posiciontren
   */

  export type AggregatePosiciontren = {
    _count: PosiciontrenCountAggregateOutputType | null
    _avg: PosiciontrenAvgAggregateOutputType | null
    _sum: PosiciontrenSumAggregateOutputType | null
    _min: PosiciontrenMinAggregateOutputType | null
    _max: PosiciontrenMaxAggregateOutputType | null
  }

  export type PosiciontrenAvgAggregateOutputType = {
    idPosicion: number | null
    idTren: number | null
    lat: Decimal | null
    lon: Decimal | null
  }

  export type PosiciontrenSumAggregateOutputType = {
    idPosicion: number | null
    idTren: number | null
    lat: Decimal | null
    lon: Decimal | null
  }

  export type PosiciontrenMinAggregateOutputType = {
    idPosicion: number | null
    idTren: number | null
    lat: Decimal | null
    lon: Decimal | null
    TimeStamp: Date | null
    motivo: string | null
  }

  export type PosiciontrenMaxAggregateOutputType = {
    idPosicion: number | null
    idTren: number | null
    lat: Decimal | null
    lon: Decimal | null
    TimeStamp: Date | null
    motivo: string | null
  }

  export type PosiciontrenCountAggregateOutputType = {
    idPosicion: number
    idTren: number
    lat: number
    lon: number
    TimeStamp: number
    motivo: number
    _all: number
  }


  export type PosiciontrenAvgAggregateInputType = {
    idPosicion?: true
    idTren?: true
    lat?: true
    lon?: true
  }

  export type PosiciontrenSumAggregateInputType = {
    idPosicion?: true
    idTren?: true
    lat?: true
    lon?: true
  }

  export type PosiciontrenMinAggregateInputType = {
    idPosicion?: true
    idTren?: true
    lat?: true
    lon?: true
    TimeStamp?: true
    motivo?: true
  }

  export type PosiciontrenMaxAggregateInputType = {
    idPosicion?: true
    idTren?: true
    lat?: true
    lon?: true
    TimeStamp?: true
    motivo?: true
  }

  export type PosiciontrenCountAggregateInputType = {
    idPosicion?: true
    idTren?: true
    lat?: true
    lon?: true
    TimeStamp?: true
    motivo?: true
    _all?: true
  }

  export type PosiciontrenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which posiciontren to aggregate.
     */
    where?: posiciontrenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of posiciontrens to fetch.
     */
    orderBy?: posiciontrenOrderByWithRelationInput | posiciontrenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: posiciontrenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` posiciontrens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` posiciontrens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned posiciontrens
    **/
    _count?: true | PosiciontrenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PosiciontrenAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PosiciontrenSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PosiciontrenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PosiciontrenMaxAggregateInputType
  }

  export type GetPosiciontrenAggregateType<T extends PosiciontrenAggregateArgs> = {
        [P in keyof T & keyof AggregatePosiciontren]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePosiciontren[P]>
      : GetScalarType<T[P], AggregatePosiciontren[P]>
  }




  export type posiciontrenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: posiciontrenWhereInput
    orderBy?: posiciontrenOrderByWithAggregationInput | posiciontrenOrderByWithAggregationInput[]
    by: PosiciontrenScalarFieldEnum[] | PosiciontrenScalarFieldEnum
    having?: posiciontrenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PosiciontrenCountAggregateInputType | true
    _avg?: PosiciontrenAvgAggregateInputType
    _sum?: PosiciontrenSumAggregateInputType
    _min?: PosiciontrenMinAggregateInputType
    _max?: PosiciontrenMaxAggregateInputType
  }

  export type PosiciontrenGroupByOutputType = {
    idPosicion: number
    idTren: number
    lat: Decimal
    lon: Decimal
    TimeStamp: Date
    motivo: string | null
    _count: PosiciontrenCountAggregateOutputType | null
    _avg: PosiciontrenAvgAggregateOutputType | null
    _sum: PosiciontrenSumAggregateOutputType | null
    _min: PosiciontrenMinAggregateOutputType | null
    _max: PosiciontrenMaxAggregateOutputType | null
  }

  type GetPosiciontrenGroupByPayload<T extends posiciontrenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PosiciontrenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PosiciontrenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PosiciontrenGroupByOutputType[P]>
            : GetScalarType<T[P], PosiciontrenGroupByOutputType[P]>
        }
      >
    >


  export type posiciontrenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idPosicion?: boolean
    idTren?: boolean
    lat?: boolean
    lon?: boolean
    TimeStamp?: boolean
    motivo?: boolean
    trenes?: boolean | trenesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["posiciontren"]>



  export type posiciontrenSelectScalar = {
    idPosicion?: boolean
    idTren?: boolean
    lat?: boolean
    lon?: boolean
    TimeStamp?: boolean
    motivo?: boolean
  }

  export type posiciontrenOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"idPosicion" | "idTren" | "lat" | "lon" | "TimeStamp" | "motivo", ExtArgs["result"]["posiciontren"]>
  export type posiciontrenInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    trenes?: boolean | trenesDefaultArgs<ExtArgs>
  }

  export type $posiciontrenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "posiciontren"
    objects: {
      trenes: Prisma.$trenesPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      idPosicion: number
      idTren: number
      lat: Prisma.Decimal
      lon: Prisma.Decimal
      TimeStamp: Date
      motivo: string | null
    }, ExtArgs["result"]["posiciontren"]>
    composites: {}
  }

  type posiciontrenGetPayload<S extends boolean | null | undefined | posiciontrenDefaultArgs> = $Result.GetResult<Prisma.$posiciontrenPayload, S>

  type posiciontrenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<posiciontrenFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PosiciontrenCountAggregateInputType | true
    }

  export interface posiciontrenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['posiciontren'], meta: { name: 'posiciontren' } }
    /**
     * Find zero or one Posiciontren that matches the filter.
     * @param {posiciontrenFindUniqueArgs} args - Arguments to find a Posiciontren
     * @example
     * // Get one Posiciontren
     * const posiciontren = await prisma.posiciontren.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends posiciontrenFindUniqueArgs>(args: SelectSubset<T, posiciontrenFindUniqueArgs<ExtArgs>>): Prisma__posiciontrenClient<$Result.GetResult<Prisma.$posiciontrenPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Posiciontren that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {posiciontrenFindUniqueOrThrowArgs} args - Arguments to find a Posiciontren
     * @example
     * // Get one Posiciontren
     * const posiciontren = await prisma.posiciontren.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends posiciontrenFindUniqueOrThrowArgs>(args: SelectSubset<T, posiciontrenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__posiciontrenClient<$Result.GetResult<Prisma.$posiciontrenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Posiciontren that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {posiciontrenFindFirstArgs} args - Arguments to find a Posiciontren
     * @example
     * // Get one Posiciontren
     * const posiciontren = await prisma.posiciontren.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends posiciontrenFindFirstArgs>(args?: SelectSubset<T, posiciontrenFindFirstArgs<ExtArgs>>): Prisma__posiciontrenClient<$Result.GetResult<Prisma.$posiciontrenPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Posiciontren that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {posiciontrenFindFirstOrThrowArgs} args - Arguments to find a Posiciontren
     * @example
     * // Get one Posiciontren
     * const posiciontren = await prisma.posiciontren.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends posiciontrenFindFirstOrThrowArgs>(args?: SelectSubset<T, posiciontrenFindFirstOrThrowArgs<ExtArgs>>): Prisma__posiciontrenClient<$Result.GetResult<Prisma.$posiciontrenPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Posiciontrens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {posiciontrenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Posiciontrens
     * const posiciontrens = await prisma.posiciontren.findMany()
     * 
     * // Get first 10 Posiciontrens
     * const posiciontrens = await prisma.posiciontren.findMany({ take: 10 })
     * 
     * // Only select the `idPosicion`
     * const posiciontrenWithIdPosicionOnly = await prisma.posiciontren.findMany({ select: { idPosicion: true } })
     * 
     */
    findMany<T extends posiciontrenFindManyArgs>(args?: SelectSubset<T, posiciontrenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$posiciontrenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Posiciontren.
     * @param {posiciontrenCreateArgs} args - Arguments to create a Posiciontren.
     * @example
     * // Create one Posiciontren
     * const Posiciontren = await prisma.posiciontren.create({
     *   data: {
     *     // ... data to create a Posiciontren
     *   }
     * })
     * 
     */
    create<T extends posiciontrenCreateArgs>(args: SelectSubset<T, posiciontrenCreateArgs<ExtArgs>>): Prisma__posiciontrenClient<$Result.GetResult<Prisma.$posiciontrenPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Posiciontrens.
     * @param {posiciontrenCreateManyArgs} args - Arguments to create many Posiciontrens.
     * @example
     * // Create many Posiciontrens
     * const posiciontren = await prisma.posiciontren.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends posiciontrenCreateManyArgs>(args?: SelectSubset<T, posiciontrenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Posiciontren.
     * @param {posiciontrenDeleteArgs} args - Arguments to delete one Posiciontren.
     * @example
     * // Delete one Posiciontren
     * const Posiciontren = await prisma.posiciontren.delete({
     *   where: {
     *     // ... filter to delete one Posiciontren
     *   }
     * })
     * 
     */
    delete<T extends posiciontrenDeleteArgs>(args: SelectSubset<T, posiciontrenDeleteArgs<ExtArgs>>): Prisma__posiciontrenClient<$Result.GetResult<Prisma.$posiciontrenPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Posiciontren.
     * @param {posiciontrenUpdateArgs} args - Arguments to update one Posiciontren.
     * @example
     * // Update one Posiciontren
     * const posiciontren = await prisma.posiciontren.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends posiciontrenUpdateArgs>(args: SelectSubset<T, posiciontrenUpdateArgs<ExtArgs>>): Prisma__posiciontrenClient<$Result.GetResult<Prisma.$posiciontrenPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Posiciontrens.
     * @param {posiciontrenDeleteManyArgs} args - Arguments to filter Posiciontrens to delete.
     * @example
     * // Delete a few Posiciontrens
     * const { count } = await prisma.posiciontren.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends posiciontrenDeleteManyArgs>(args?: SelectSubset<T, posiciontrenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Posiciontrens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {posiciontrenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Posiciontrens
     * const posiciontren = await prisma.posiciontren.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends posiciontrenUpdateManyArgs>(args: SelectSubset<T, posiciontrenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Posiciontren.
     * @param {posiciontrenUpsertArgs} args - Arguments to update or create a Posiciontren.
     * @example
     * // Update or create a Posiciontren
     * const posiciontren = await prisma.posiciontren.upsert({
     *   create: {
     *     // ... data to create a Posiciontren
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Posiciontren we want to update
     *   }
     * })
     */
    upsert<T extends posiciontrenUpsertArgs>(args: SelectSubset<T, posiciontrenUpsertArgs<ExtArgs>>): Prisma__posiciontrenClient<$Result.GetResult<Prisma.$posiciontrenPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Posiciontrens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {posiciontrenCountArgs} args - Arguments to filter Posiciontrens to count.
     * @example
     * // Count the number of Posiciontrens
     * const count = await prisma.posiciontren.count({
     *   where: {
     *     // ... the filter for the Posiciontrens we want to count
     *   }
     * })
    **/
    count<T extends posiciontrenCountArgs>(
      args?: Subset<T, posiciontrenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PosiciontrenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Posiciontren.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PosiciontrenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PosiciontrenAggregateArgs>(args: Subset<T, PosiciontrenAggregateArgs>): Prisma.PrismaPromise<GetPosiciontrenAggregateType<T>>

    /**
     * Group by Posiciontren.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {posiciontrenGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends posiciontrenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: posiciontrenGroupByArgs['orderBy'] }
        : { orderBy?: posiciontrenGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, posiciontrenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPosiciontrenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the posiciontren model
   */
  readonly fields: posiciontrenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for posiciontren.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__posiciontrenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    trenes<T extends trenesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, trenesDefaultArgs<ExtArgs>>): Prisma__trenesClient<$Result.GetResult<Prisma.$trenesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the posiciontren model
   */
  interface posiciontrenFieldRefs {
    readonly idPosicion: FieldRef<"posiciontren", 'Int'>
    readonly idTren: FieldRef<"posiciontren", 'Int'>
    readonly lat: FieldRef<"posiciontren", 'Decimal'>
    readonly lon: FieldRef<"posiciontren", 'Decimal'>
    readonly TimeStamp: FieldRef<"posiciontren", 'DateTime'>
    readonly motivo: FieldRef<"posiciontren", 'String'>
  }
    

  // Custom InputTypes
  /**
   * posiciontren findUnique
   */
  export type posiciontrenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren
     */
    select?: posiciontrenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren
     */
    omit?: posiciontrenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontrenInclude<ExtArgs> | null
    /**
     * Filter, which posiciontren to fetch.
     */
    where: posiciontrenWhereUniqueInput
  }

  /**
   * posiciontren findUniqueOrThrow
   */
  export type posiciontrenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren
     */
    select?: posiciontrenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren
     */
    omit?: posiciontrenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontrenInclude<ExtArgs> | null
    /**
     * Filter, which posiciontren to fetch.
     */
    where: posiciontrenWhereUniqueInput
  }

  /**
   * posiciontren findFirst
   */
  export type posiciontrenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren
     */
    select?: posiciontrenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren
     */
    omit?: posiciontrenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontrenInclude<ExtArgs> | null
    /**
     * Filter, which posiciontren to fetch.
     */
    where?: posiciontrenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of posiciontrens to fetch.
     */
    orderBy?: posiciontrenOrderByWithRelationInput | posiciontrenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for posiciontrens.
     */
    cursor?: posiciontrenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` posiciontrens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` posiciontrens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of posiciontrens.
     */
    distinct?: PosiciontrenScalarFieldEnum | PosiciontrenScalarFieldEnum[]
  }

  /**
   * posiciontren findFirstOrThrow
   */
  export type posiciontrenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren
     */
    select?: posiciontrenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren
     */
    omit?: posiciontrenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontrenInclude<ExtArgs> | null
    /**
     * Filter, which posiciontren to fetch.
     */
    where?: posiciontrenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of posiciontrens to fetch.
     */
    orderBy?: posiciontrenOrderByWithRelationInput | posiciontrenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for posiciontrens.
     */
    cursor?: posiciontrenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` posiciontrens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` posiciontrens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of posiciontrens.
     */
    distinct?: PosiciontrenScalarFieldEnum | PosiciontrenScalarFieldEnum[]
  }

  /**
   * posiciontren findMany
   */
  export type posiciontrenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren
     */
    select?: posiciontrenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren
     */
    omit?: posiciontrenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontrenInclude<ExtArgs> | null
    /**
     * Filter, which posiciontrens to fetch.
     */
    where?: posiciontrenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of posiciontrens to fetch.
     */
    orderBy?: posiciontrenOrderByWithRelationInput | posiciontrenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing posiciontrens.
     */
    cursor?: posiciontrenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` posiciontrens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` posiciontrens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of posiciontrens.
     */
    distinct?: PosiciontrenScalarFieldEnum | PosiciontrenScalarFieldEnum[]
  }

  /**
   * posiciontren create
   */
  export type posiciontrenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren
     */
    select?: posiciontrenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren
     */
    omit?: posiciontrenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontrenInclude<ExtArgs> | null
    /**
     * The data needed to create a posiciontren.
     */
    data: XOR<posiciontrenCreateInput, posiciontrenUncheckedCreateInput>
  }

  /**
   * posiciontren createMany
   */
  export type posiciontrenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many posiciontrens.
     */
    data: posiciontrenCreateManyInput | posiciontrenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * posiciontren update
   */
  export type posiciontrenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren
     */
    select?: posiciontrenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren
     */
    omit?: posiciontrenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontrenInclude<ExtArgs> | null
    /**
     * The data needed to update a posiciontren.
     */
    data: XOR<posiciontrenUpdateInput, posiciontrenUncheckedUpdateInput>
    /**
     * Choose, which posiciontren to update.
     */
    where: posiciontrenWhereUniqueInput
  }

  /**
   * posiciontren updateMany
   */
  export type posiciontrenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update posiciontrens.
     */
    data: XOR<posiciontrenUpdateManyMutationInput, posiciontrenUncheckedUpdateManyInput>
    /**
     * Filter which posiciontrens to update
     */
    where?: posiciontrenWhereInput
    /**
     * Limit how many posiciontrens to update.
     */
    limit?: number
  }

  /**
   * posiciontren upsert
   */
  export type posiciontrenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren
     */
    select?: posiciontrenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren
     */
    omit?: posiciontrenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontrenInclude<ExtArgs> | null
    /**
     * The filter to search for the posiciontren to update in case it exists.
     */
    where: posiciontrenWhereUniqueInput
    /**
     * In case the posiciontren found by the `where` argument doesn't exist, create a new posiciontren with this data.
     */
    create: XOR<posiciontrenCreateInput, posiciontrenUncheckedCreateInput>
    /**
     * In case the posiciontren was found with the provided `where` argument, update it with this data.
     */
    update: XOR<posiciontrenUpdateInput, posiciontrenUncheckedUpdateInput>
  }

  /**
   * posiciontren delete
   */
  export type posiciontrenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren
     */
    select?: posiciontrenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren
     */
    omit?: posiciontrenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontrenInclude<ExtArgs> | null
    /**
     * Filter which posiciontren to delete.
     */
    where: posiciontrenWhereUniqueInput
  }

  /**
   * posiciontren deleteMany
   */
  export type posiciontrenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which posiciontrens to delete
     */
    where?: posiciontrenWhereInput
    /**
     * Limit how many posiciontrens to delete.
     */
    limit?: number
  }

  /**
   * posiciontren without action
   */
  export type posiciontrenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren
     */
    select?: posiciontrenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren
     */
    omit?: posiciontrenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontrenInclude<ExtArgs> | null
  }


  /**
   * Model posiciontren_actual
   */

  export type AggregatePosiciontren_actual = {
    _count: Posiciontren_actualCountAggregateOutputType | null
    _avg: Posiciontren_actualAvgAggregateOutputType | null
    _sum: Posiciontren_actualSumAggregateOutputType | null
    _min: Posiciontren_actualMinAggregateOutputType | null
    _max: Posiciontren_actualMaxAggregateOutputType | null
  }

  export type Posiciontren_actualAvgAggregateOutputType = {
    idTren: number | null
    lat: Decimal | null
    lon: Decimal | null
    progreso: number | null
    estacionActualId: number | null
    siguienteEstacionId: number | null
  }

  export type Posiciontren_actualSumAggregateOutputType = {
    idTren: number | null
    lat: Decimal | null
    lon: Decimal | null
    progreso: number | null
    estacionActualId: number | null
    siguienteEstacionId: number | null
  }

  export type Posiciontren_actualMinAggregateOutputType = {
    idTren: number | null
    lat: Decimal | null
    lon: Decimal | null
    progreso: number | null
    estacionActualId: number | null
    siguienteEstacionId: number | null
    updatedAt: Date | null
  }

  export type Posiciontren_actualMaxAggregateOutputType = {
    idTren: number | null
    lat: Decimal | null
    lon: Decimal | null
    progreso: number | null
    estacionActualId: number | null
    siguienteEstacionId: number | null
    updatedAt: Date | null
  }

  export type Posiciontren_actualCountAggregateOutputType = {
    idTren: number
    lat: number
    lon: number
    progreso: number
    estacionActualId: number
    siguienteEstacionId: number
    updatedAt: number
    _all: number
  }


  export type Posiciontren_actualAvgAggregateInputType = {
    idTren?: true
    lat?: true
    lon?: true
    progreso?: true
    estacionActualId?: true
    siguienteEstacionId?: true
  }

  export type Posiciontren_actualSumAggregateInputType = {
    idTren?: true
    lat?: true
    lon?: true
    progreso?: true
    estacionActualId?: true
    siguienteEstacionId?: true
  }

  export type Posiciontren_actualMinAggregateInputType = {
    idTren?: true
    lat?: true
    lon?: true
    progreso?: true
    estacionActualId?: true
    siguienteEstacionId?: true
    updatedAt?: true
  }

  export type Posiciontren_actualMaxAggregateInputType = {
    idTren?: true
    lat?: true
    lon?: true
    progreso?: true
    estacionActualId?: true
    siguienteEstacionId?: true
    updatedAt?: true
  }

  export type Posiciontren_actualCountAggregateInputType = {
    idTren?: true
    lat?: true
    lon?: true
    progreso?: true
    estacionActualId?: true
    siguienteEstacionId?: true
    updatedAt?: true
    _all?: true
  }

  export type Posiciontren_actualAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which posiciontren_actual to aggregate.
     */
    where?: posiciontren_actualWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of posiciontren_actuals to fetch.
     */
    orderBy?: posiciontren_actualOrderByWithRelationInput | posiciontren_actualOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: posiciontren_actualWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` posiciontren_actuals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` posiciontren_actuals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned posiciontren_actuals
    **/
    _count?: true | Posiciontren_actualCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Posiciontren_actualAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Posiciontren_actualSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Posiciontren_actualMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Posiciontren_actualMaxAggregateInputType
  }

  export type GetPosiciontren_actualAggregateType<T extends Posiciontren_actualAggregateArgs> = {
        [P in keyof T & keyof AggregatePosiciontren_actual]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePosiciontren_actual[P]>
      : GetScalarType<T[P], AggregatePosiciontren_actual[P]>
  }




  export type posiciontren_actualGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: posiciontren_actualWhereInput
    orderBy?: posiciontren_actualOrderByWithAggregationInput | posiciontren_actualOrderByWithAggregationInput[]
    by: Posiciontren_actualScalarFieldEnum[] | Posiciontren_actualScalarFieldEnum
    having?: posiciontren_actualScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Posiciontren_actualCountAggregateInputType | true
    _avg?: Posiciontren_actualAvgAggregateInputType
    _sum?: Posiciontren_actualSumAggregateInputType
    _min?: Posiciontren_actualMinAggregateInputType
    _max?: Posiciontren_actualMaxAggregateInputType
  }

  export type Posiciontren_actualGroupByOutputType = {
    idTren: number
    lat: Decimal
    lon: Decimal
    progreso: number
    estacionActualId: number
    siguienteEstacionId: number | null
    updatedAt: Date
    _count: Posiciontren_actualCountAggregateOutputType | null
    _avg: Posiciontren_actualAvgAggregateOutputType | null
    _sum: Posiciontren_actualSumAggregateOutputType | null
    _min: Posiciontren_actualMinAggregateOutputType | null
    _max: Posiciontren_actualMaxAggregateOutputType | null
  }

  type GetPosiciontren_actualGroupByPayload<T extends posiciontren_actualGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Posiciontren_actualGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Posiciontren_actualGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Posiciontren_actualGroupByOutputType[P]>
            : GetScalarType<T[P], Posiciontren_actualGroupByOutputType[P]>
        }
      >
    >


  export type posiciontren_actualSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idTren?: boolean
    lat?: boolean
    lon?: boolean
    progreso?: boolean
    estacionActualId?: boolean
    siguienteEstacionId?: boolean
    updatedAt?: boolean
    trenes?: boolean | trenesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["posiciontren_actual"]>



  export type posiciontren_actualSelectScalar = {
    idTren?: boolean
    lat?: boolean
    lon?: boolean
    progreso?: boolean
    estacionActualId?: boolean
    siguienteEstacionId?: boolean
    updatedAt?: boolean
  }

  export type posiciontren_actualOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"idTren" | "lat" | "lon" | "progreso" | "estacionActualId" | "siguienteEstacionId" | "updatedAt", ExtArgs["result"]["posiciontren_actual"]>
  export type posiciontren_actualInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    trenes?: boolean | trenesDefaultArgs<ExtArgs>
  }

  export type $posiciontren_actualPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "posiciontren_actual"
    objects: {
      trenes: Prisma.$trenesPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      idTren: number
      lat: Prisma.Decimal
      lon: Prisma.Decimal
      progreso: number
      estacionActualId: number
      siguienteEstacionId: number | null
      updatedAt: Date
    }, ExtArgs["result"]["posiciontren_actual"]>
    composites: {}
  }

  type posiciontren_actualGetPayload<S extends boolean | null | undefined | posiciontren_actualDefaultArgs> = $Result.GetResult<Prisma.$posiciontren_actualPayload, S>

  type posiciontren_actualCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<posiciontren_actualFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Posiciontren_actualCountAggregateInputType | true
    }

  export interface posiciontren_actualDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['posiciontren_actual'], meta: { name: 'posiciontren_actual' } }
    /**
     * Find zero or one Posiciontren_actual that matches the filter.
     * @param {posiciontren_actualFindUniqueArgs} args - Arguments to find a Posiciontren_actual
     * @example
     * // Get one Posiciontren_actual
     * const posiciontren_actual = await prisma.posiciontren_actual.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends posiciontren_actualFindUniqueArgs>(args: SelectSubset<T, posiciontren_actualFindUniqueArgs<ExtArgs>>): Prisma__posiciontren_actualClient<$Result.GetResult<Prisma.$posiciontren_actualPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Posiciontren_actual that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {posiciontren_actualFindUniqueOrThrowArgs} args - Arguments to find a Posiciontren_actual
     * @example
     * // Get one Posiciontren_actual
     * const posiciontren_actual = await prisma.posiciontren_actual.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends posiciontren_actualFindUniqueOrThrowArgs>(args: SelectSubset<T, posiciontren_actualFindUniqueOrThrowArgs<ExtArgs>>): Prisma__posiciontren_actualClient<$Result.GetResult<Prisma.$posiciontren_actualPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Posiciontren_actual that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {posiciontren_actualFindFirstArgs} args - Arguments to find a Posiciontren_actual
     * @example
     * // Get one Posiciontren_actual
     * const posiciontren_actual = await prisma.posiciontren_actual.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends posiciontren_actualFindFirstArgs>(args?: SelectSubset<T, posiciontren_actualFindFirstArgs<ExtArgs>>): Prisma__posiciontren_actualClient<$Result.GetResult<Prisma.$posiciontren_actualPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Posiciontren_actual that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {posiciontren_actualFindFirstOrThrowArgs} args - Arguments to find a Posiciontren_actual
     * @example
     * // Get one Posiciontren_actual
     * const posiciontren_actual = await prisma.posiciontren_actual.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends posiciontren_actualFindFirstOrThrowArgs>(args?: SelectSubset<T, posiciontren_actualFindFirstOrThrowArgs<ExtArgs>>): Prisma__posiciontren_actualClient<$Result.GetResult<Prisma.$posiciontren_actualPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Posiciontren_actuals that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {posiciontren_actualFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Posiciontren_actuals
     * const posiciontren_actuals = await prisma.posiciontren_actual.findMany()
     * 
     * // Get first 10 Posiciontren_actuals
     * const posiciontren_actuals = await prisma.posiciontren_actual.findMany({ take: 10 })
     * 
     * // Only select the `idTren`
     * const posiciontren_actualWithIdTrenOnly = await prisma.posiciontren_actual.findMany({ select: { idTren: true } })
     * 
     */
    findMany<T extends posiciontren_actualFindManyArgs>(args?: SelectSubset<T, posiciontren_actualFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$posiciontren_actualPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Posiciontren_actual.
     * @param {posiciontren_actualCreateArgs} args - Arguments to create a Posiciontren_actual.
     * @example
     * // Create one Posiciontren_actual
     * const Posiciontren_actual = await prisma.posiciontren_actual.create({
     *   data: {
     *     // ... data to create a Posiciontren_actual
     *   }
     * })
     * 
     */
    create<T extends posiciontren_actualCreateArgs>(args: SelectSubset<T, posiciontren_actualCreateArgs<ExtArgs>>): Prisma__posiciontren_actualClient<$Result.GetResult<Prisma.$posiciontren_actualPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Posiciontren_actuals.
     * @param {posiciontren_actualCreateManyArgs} args - Arguments to create many Posiciontren_actuals.
     * @example
     * // Create many Posiciontren_actuals
     * const posiciontren_actual = await prisma.posiciontren_actual.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends posiciontren_actualCreateManyArgs>(args?: SelectSubset<T, posiciontren_actualCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Posiciontren_actual.
     * @param {posiciontren_actualDeleteArgs} args - Arguments to delete one Posiciontren_actual.
     * @example
     * // Delete one Posiciontren_actual
     * const Posiciontren_actual = await prisma.posiciontren_actual.delete({
     *   where: {
     *     // ... filter to delete one Posiciontren_actual
     *   }
     * })
     * 
     */
    delete<T extends posiciontren_actualDeleteArgs>(args: SelectSubset<T, posiciontren_actualDeleteArgs<ExtArgs>>): Prisma__posiciontren_actualClient<$Result.GetResult<Prisma.$posiciontren_actualPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Posiciontren_actual.
     * @param {posiciontren_actualUpdateArgs} args - Arguments to update one Posiciontren_actual.
     * @example
     * // Update one Posiciontren_actual
     * const posiciontren_actual = await prisma.posiciontren_actual.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends posiciontren_actualUpdateArgs>(args: SelectSubset<T, posiciontren_actualUpdateArgs<ExtArgs>>): Prisma__posiciontren_actualClient<$Result.GetResult<Prisma.$posiciontren_actualPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Posiciontren_actuals.
     * @param {posiciontren_actualDeleteManyArgs} args - Arguments to filter Posiciontren_actuals to delete.
     * @example
     * // Delete a few Posiciontren_actuals
     * const { count } = await prisma.posiciontren_actual.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends posiciontren_actualDeleteManyArgs>(args?: SelectSubset<T, posiciontren_actualDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Posiciontren_actuals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {posiciontren_actualUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Posiciontren_actuals
     * const posiciontren_actual = await prisma.posiciontren_actual.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends posiciontren_actualUpdateManyArgs>(args: SelectSubset<T, posiciontren_actualUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Posiciontren_actual.
     * @param {posiciontren_actualUpsertArgs} args - Arguments to update or create a Posiciontren_actual.
     * @example
     * // Update or create a Posiciontren_actual
     * const posiciontren_actual = await prisma.posiciontren_actual.upsert({
     *   create: {
     *     // ... data to create a Posiciontren_actual
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Posiciontren_actual we want to update
     *   }
     * })
     */
    upsert<T extends posiciontren_actualUpsertArgs>(args: SelectSubset<T, posiciontren_actualUpsertArgs<ExtArgs>>): Prisma__posiciontren_actualClient<$Result.GetResult<Prisma.$posiciontren_actualPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Posiciontren_actuals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {posiciontren_actualCountArgs} args - Arguments to filter Posiciontren_actuals to count.
     * @example
     * // Count the number of Posiciontren_actuals
     * const count = await prisma.posiciontren_actual.count({
     *   where: {
     *     // ... the filter for the Posiciontren_actuals we want to count
     *   }
     * })
    **/
    count<T extends posiciontren_actualCountArgs>(
      args?: Subset<T, posiciontren_actualCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Posiciontren_actualCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Posiciontren_actual.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Posiciontren_actualAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Posiciontren_actualAggregateArgs>(args: Subset<T, Posiciontren_actualAggregateArgs>): Prisma.PrismaPromise<GetPosiciontren_actualAggregateType<T>>

    /**
     * Group by Posiciontren_actual.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {posiciontren_actualGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends posiciontren_actualGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: posiciontren_actualGroupByArgs['orderBy'] }
        : { orderBy?: posiciontren_actualGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, posiciontren_actualGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPosiciontren_actualGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the posiciontren_actual model
   */
  readonly fields: posiciontren_actualFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for posiciontren_actual.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__posiciontren_actualClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    trenes<T extends trenesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, trenesDefaultArgs<ExtArgs>>): Prisma__trenesClient<$Result.GetResult<Prisma.$trenesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the posiciontren_actual model
   */
  interface posiciontren_actualFieldRefs {
    readonly idTren: FieldRef<"posiciontren_actual", 'Int'>
    readonly lat: FieldRef<"posiciontren_actual", 'Decimal'>
    readonly lon: FieldRef<"posiciontren_actual", 'Decimal'>
    readonly progreso: FieldRef<"posiciontren_actual", 'Float'>
    readonly estacionActualId: FieldRef<"posiciontren_actual", 'Int'>
    readonly siguienteEstacionId: FieldRef<"posiciontren_actual", 'Int'>
    readonly updatedAt: FieldRef<"posiciontren_actual", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * posiciontren_actual findUnique
   */
  export type posiciontren_actualFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren_actual
     */
    select?: posiciontren_actualSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren_actual
     */
    omit?: posiciontren_actualOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontren_actualInclude<ExtArgs> | null
    /**
     * Filter, which posiciontren_actual to fetch.
     */
    where: posiciontren_actualWhereUniqueInput
  }

  /**
   * posiciontren_actual findUniqueOrThrow
   */
  export type posiciontren_actualFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren_actual
     */
    select?: posiciontren_actualSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren_actual
     */
    omit?: posiciontren_actualOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontren_actualInclude<ExtArgs> | null
    /**
     * Filter, which posiciontren_actual to fetch.
     */
    where: posiciontren_actualWhereUniqueInput
  }

  /**
   * posiciontren_actual findFirst
   */
  export type posiciontren_actualFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren_actual
     */
    select?: posiciontren_actualSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren_actual
     */
    omit?: posiciontren_actualOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontren_actualInclude<ExtArgs> | null
    /**
     * Filter, which posiciontren_actual to fetch.
     */
    where?: posiciontren_actualWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of posiciontren_actuals to fetch.
     */
    orderBy?: posiciontren_actualOrderByWithRelationInput | posiciontren_actualOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for posiciontren_actuals.
     */
    cursor?: posiciontren_actualWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` posiciontren_actuals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` posiciontren_actuals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of posiciontren_actuals.
     */
    distinct?: Posiciontren_actualScalarFieldEnum | Posiciontren_actualScalarFieldEnum[]
  }

  /**
   * posiciontren_actual findFirstOrThrow
   */
  export type posiciontren_actualFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren_actual
     */
    select?: posiciontren_actualSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren_actual
     */
    omit?: posiciontren_actualOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontren_actualInclude<ExtArgs> | null
    /**
     * Filter, which posiciontren_actual to fetch.
     */
    where?: posiciontren_actualWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of posiciontren_actuals to fetch.
     */
    orderBy?: posiciontren_actualOrderByWithRelationInput | posiciontren_actualOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for posiciontren_actuals.
     */
    cursor?: posiciontren_actualWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` posiciontren_actuals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` posiciontren_actuals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of posiciontren_actuals.
     */
    distinct?: Posiciontren_actualScalarFieldEnum | Posiciontren_actualScalarFieldEnum[]
  }

  /**
   * posiciontren_actual findMany
   */
  export type posiciontren_actualFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren_actual
     */
    select?: posiciontren_actualSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren_actual
     */
    omit?: posiciontren_actualOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontren_actualInclude<ExtArgs> | null
    /**
     * Filter, which posiciontren_actuals to fetch.
     */
    where?: posiciontren_actualWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of posiciontren_actuals to fetch.
     */
    orderBy?: posiciontren_actualOrderByWithRelationInput | posiciontren_actualOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing posiciontren_actuals.
     */
    cursor?: posiciontren_actualWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` posiciontren_actuals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` posiciontren_actuals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of posiciontren_actuals.
     */
    distinct?: Posiciontren_actualScalarFieldEnum | Posiciontren_actualScalarFieldEnum[]
  }

  /**
   * posiciontren_actual create
   */
  export type posiciontren_actualCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren_actual
     */
    select?: posiciontren_actualSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren_actual
     */
    omit?: posiciontren_actualOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontren_actualInclude<ExtArgs> | null
    /**
     * The data needed to create a posiciontren_actual.
     */
    data: XOR<posiciontren_actualCreateInput, posiciontren_actualUncheckedCreateInput>
  }

  /**
   * posiciontren_actual createMany
   */
  export type posiciontren_actualCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many posiciontren_actuals.
     */
    data: posiciontren_actualCreateManyInput | posiciontren_actualCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * posiciontren_actual update
   */
  export type posiciontren_actualUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren_actual
     */
    select?: posiciontren_actualSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren_actual
     */
    omit?: posiciontren_actualOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontren_actualInclude<ExtArgs> | null
    /**
     * The data needed to update a posiciontren_actual.
     */
    data: XOR<posiciontren_actualUpdateInput, posiciontren_actualUncheckedUpdateInput>
    /**
     * Choose, which posiciontren_actual to update.
     */
    where: posiciontren_actualWhereUniqueInput
  }

  /**
   * posiciontren_actual updateMany
   */
  export type posiciontren_actualUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update posiciontren_actuals.
     */
    data: XOR<posiciontren_actualUpdateManyMutationInput, posiciontren_actualUncheckedUpdateManyInput>
    /**
     * Filter which posiciontren_actuals to update
     */
    where?: posiciontren_actualWhereInput
    /**
     * Limit how many posiciontren_actuals to update.
     */
    limit?: number
  }

  /**
   * posiciontren_actual upsert
   */
  export type posiciontren_actualUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren_actual
     */
    select?: posiciontren_actualSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren_actual
     */
    omit?: posiciontren_actualOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontren_actualInclude<ExtArgs> | null
    /**
     * The filter to search for the posiciontren_actual to update in case it exists.
     */
    where: posiciontren_actualWhereUniqueInput
    /**
     * In case the posiciontren_actual found by the `where` argument doesn't exist, create a new posiciontren_actual with this data.
     */
    create: XOR<posiciontren_actualCreateInput, posiciontren_actualUncheckedCreateInput>
    /**
     * In case the posiciontren_actual was found with the provided `where` argument, update it with this data.
     */
    update: XOR<posiciontren_actualUpdateInput, posiciontren_actualUncheckedUpdateInput>
  }

  /**
   * posiciontren_actual delete
   */
  export type posiciontren_actualDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren_actual
     */
    select?: posiciontren_actualSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren_actual
     */
    omit?: posiciontren_actualOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontren_actualInclude<ExtArgs> | null
    /**
     * Filter which posiciontren_actual to delete.
     */
    where: posiciontren_actualWhereUniqueInput
  }

  /**
   * posiciontren_actual deleteMany
   */
  export type posiciontren_actualDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which posiciontren_actuals to delete
     */
    where?: posiciontren_actualWhereInput
    /**
     * Limit how many posiciontren_actuals to delete.
     */
    limit?: number
  }

  /**
   * posiciontren_actual without action
   */
  export type posiciontren_actualDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren_actual
     */
    select?: posiciontren_actualSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren_actual
     */
    omit?: posiciontren_actualOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontren_actualInclude<ExtArgs> | null
  }


  /**
   * Model roles
   */

  export type AggregateRoles = {
    _count: RolesCountAggregateOutputType | null
    _avg: RolesAvgAggregateOutputType | null
    _sum: RolesSumAggregateOutputType | null
    _min: RolesMinAggregateOutputType | null
    _max: RolesMaxAggregateOutputType | null
  }

  export type RolesAvgAggregateOutputType = {
    idRoles: number | null
  }

  export type RolesSumAggregateOutputType = {
    idRoles: number | null
  }

  export type RolesMinAggregateOutputType = {
    idRoles: number | null
    NombreRol: string | null
  }

  export type RolesMaxAggregateOutputType = {
    idRoles: number | null
    NombreRol: string | null
  }

  export type RolesCountAggregateOutputType = {
    idRoles: number
    NombreRol: number
    _all: number
  }


  export type RolesAvgAggregateInputType = {
    idRoles?: true
  }

  export type RolesSumAggregateInputType = {
    idRoles?: true
  }

  export type RolesMinAggregateInputType = {
    idRoles?: true
    NombreRol?: true
  }

  export type RolesMaxAggregateInputType = {
    idRoles?: true
    NombreRol?: true
  }

  export type RolesCountAggregateInputType = {
    idRoles?: true
    NombreRol?: true
    _all?: true
  }

  export type RolesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which roles to aggregate.
     */
    where?: rolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of roles to fetch.
     */
    orderBy?: rolesOrderByWithRelationInput | rolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: rolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned roles
    **/
    _count?: true | RolesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RolesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RolesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RolesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RolesMaxAggregateInputType
  }

  export type GetRolesAggregateType<T extends RolesAggregateArgs> = {
        [P in keyof T & keyof AggregateRoles]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRoles[P]>
      : GetScalarType<T[P], AggregateRoles[P]>
  }




  export type rolesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: rolesWhereInput
    orderBy?: rolesOrderByWithAggregationInput | rolesOrderByWithAggregationInput[]
    by: RolesScalarFieldEnum[] | RolesScalarFieldEnum
    having?: rolesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RolesCountAggregateInputType | true
    _avg?: RolesAvgAggregateInputType
    _sum?: RolesSumAggregateInputType
    _min?: RolesMinAggregateInputType
    _max?: RolesMaxAggregateInputType
  }

  export type RolesGroupByOutputType = {
    idRoles: number
    NombreRol: string
    _count: RolesCountAggregateOutputType | null
    _avg: RolesAvgAggregateOutputType | null
    _sum: RolesSumAggregateOutputType | null
    _min: RolesMinAggregateOutputType | null
    _max: RolesMaxAggregateOutputType | null
  }

  type GetRolesGroupByPayload<T extends rolesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RolesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RolesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RolesGroupByOutputType[P]>
            : GetScalarType<T[P], RolesGroupByOutputType[P]>
        }
      >
    >


  export type rolesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idRoles?: boolean
    NombreRol?: boolean
    usuarios?: boolean | roles$usuariosArgs<ExtArgs>
    _count?: boolean | RolesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["roles"]>



  export type rolesSelectScalar = {
    idRoles?: boolean
    NombreRol?: boolean
  }

  export type rolesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"idRoles" | "NombreRol", ExtArgs["result"]["roles"]>
  export type rolesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    usuarios?: boolean | roles$usuariosArgs<ExtArgs>
    _count?: boolean | RolesCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $rolesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "roles"
    objects: {
      usuarios: Prisma.$usuariosPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      idRoles: number
      NombreRol: string
    }, ExtArgs["result"]["roles"]>
    composites: {}
  }

  type rolesGetPayload<S extends boolean | null | undefined | rolesDefaultArgs> = $Result.GetResult<Prisma.$rolesPayload, S>

  type rolesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<rolesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RolesCountAggregateInputType | true
    }

  export interface rolesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['roles'], meta: { name: 'roles' } }
    /**
     * Find zero or one Roles that matches the filter.
     * @param {rolesFindUniqueArgs} args - Arguments to find a Roles
     * @example
     * // Get one Roles
     * const roles = await prisma.roles.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends rolesFindUniqueArgs>(args: SelectSubset<T, rolesFindUniqueArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Roles that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {rolesFindUniqueOrThrowArgs} args - Arguments to find a Roles
     * @example
     * // Get one Roles
     * const roles = await prisma.roles.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends rolesFindUniqueOrThrowArgs>(args: SelectSubset<T, rolesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Roles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rolesFindFirstArgs} args - Arguments to find a Roles
     * @example
     * // Get one Roles
     * const roles = await prisma.roles.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends rolesFindFirstArgs>(args?: SelectSubset<T, rolesFindFirstArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Roles that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rolesFindFirstOrThrowArgs} args - Arguments to find a Roles
     * @example
     * // Get one Roles
     * const roles = await prisma.roles.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends rolesFindFirstOrThrowArgs>(args?: SelectSubset<T, rolesFindFirstOrThrowArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Roles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rolesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Roles
     * const roles = await prisma.roles.findMany()
     * 
     * // Get first 10 Roles
     * const roles = await prisma.roles.findMany({ take: 10 })
     * 
     * // Only select the `idRoles`
     * const rolesWithIdRolesOnly = await prisma.roles.findMany({ select: { idRoles: true } })
     * 
     */
    findMany<T extends rolesFindManyArgs>(args?: SelectSubset<T, rolesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Roles.
     * @param {rolesCreateArgs} args - Arguments to create a Roles.
     * @example
     * // Create one Roles
     * const Roles = await prisma.roles.create({
     *   data: {
     *     // ... data to create a Roles
     *   }
     * })
     * 
     */
    create<T extends rolesCreateArgs>(args: SelectSubset<T, rolesCreateArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Roles.
     * @param {rolesCreateManyArgs} args - Arguments to create many Roles.
     * @example
     * // Create many Roles
     * const roles = await prisma.roles.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends rolesCreateManyArgs>(args?: SelectSubset<T, rolesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Roles.
     * @param {rolesDeleteArgs} args - Arguments to delete one Roles.
     * @example
     * // Delete one Roles
     * const Roles = await prisma.roles.delete({
     *   where: {
     *     // ... filter to delete one Roles
     *   }
     * })
     * 
     */
    delete<T extends rolesDeleteArgs>(args: SelectSubset<T, rolesDeleteArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Roles.
     * @param {rolesUpdateArgs} args - Arguments to update one Roles.
     * @example
     * // Update one Roles
     * const roles = await prisma.roles.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends rolesUpdateArgs>(args: SelectSubset<T, rolesUpdateArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Roles.
     * @param {rolesDeleteManyArgs} args - Arguments to filter Roles to delete.
     * @example
     * // Delete a few Roles
     * const { count } = await prisma.roles.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends rolesDeleteManyArgs>(args?: SelectSubset<T, rolesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rolesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Roles
     * const roles = await prisma.roles.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends rolesUpdateManyArgs>(args: SelectSubset<T, rolesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Roles.
     * @param {rolesUpsertArgs} args - Arguments to update or create a Roles.
     * @example
     * // Update or create a Roles
     * const roles = await prisma.roles.upsert({
     *   create: {
     *     // ... data to create a Roles
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Roles we want to update
     *   }
     * })
     */
    upsert<T extends rolesUpsertArgs>(args: SelectSubset<T, rolesUpsertArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rolesCountArgs} args - Arguments to filter Roles to count.
     * @example
     * // Count the number of Roles
     * const count = await prisma.roles.count({
     *   where: {
     *     // ... the filter for the Roles we want to count
     *   }
     * })
    **/
    count<T extends rolesCountArgs>(
      args?: Subset<T, rolesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RolesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RolesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RolesAggregateArgs>(args: Subset<T, RolesAggregateArgs>): Prisma.PrismaPromise<GetRolesAggregateType<T>>

    /**
     * Group by Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rolesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends rolesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: rolesGroupByArgs['orderBy'] }
        : { orderBy?: rolesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, rolesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRolesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the roles model
   */
  readonly fields: rolesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for roles.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__rolesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    usuarios<T extends roles$usuariosArgs<ExtArgs> = {}>(args?: Subset<T, roles$usuariosArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$usuariosPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the roles model
   */
  interface rolesFieldRefs {
    readonly idRoles: FieldRef<"roles", 'Int'>
    readonly NombreRol: FieldRef<"roles", 'String'>
  }
    

  // Custom InputTypes
  /**
   * roles findUnique
   */
  export type rolesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
    /**
     * Filter, which roles to fetch.
     */
    where: rolesWhereUniqueInput
  }

  /**
   * roles findUniqueOrThrow
   */
  export type rolesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
    /**
     * Filter, which roles to fetch.
     */
    where: rolesWhereUniqueInput
  }

  /**
   * roles findFirst
   */
  export type rolesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
    /**
     * Filter, which roles to fetch.
     */
    where?: rolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of roles to fetch.
     */
    orderBy?: rolesOrderByWithRelationInput | rolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for roles.
     */
    cursor?: rolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of roles.
     */
    distinct?: RolesScalarFieldEnum | RolesScalarFieldEnum[]
  }

  /**
   * roles findFirstOrThrow
   */
  export type rolesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
    /**
     * Filter, which roles to fetch.
     */
    where?: rolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of roles to fetch.
     */
    orderBy?: rolesOrderByWithRelationInput | rolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for roles.
     */
    cursor?: rolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of roles.
     */
    distinct?: RolesScalarFieldEnum | RolesScalarFieldEnum[]
  }

  /**
   * roles findMany
   */
  export type rolesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
    /**
     * Filter, which roles to fetch.
     */
    where?: rolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of roles to fetch.
     */
    orderBy?: rolesOrderByWithRelationInput | rolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing roles.
     */
    cursor?: rolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of roles.
     */
    distinct?: RolesScalarFieldEnum | RolesScalarFieldEnum[]
  }

  /**
   * roles create
   */
  export type rolesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
    /**
     * The data needed to create a roles.
     */
    data: XOR<rolesCreateInput, rolesUncheckedCreateInput>
  }

  /**
   * roles createMany
   */
  export type rolesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many roles.
     */
    data: rolesCreateManyInput | rolesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * roles update
   */
  export type rolesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
    /**
     * The data needed to update a roles.
     */
    data: XOR<rolesUpdateInput, rolesUncheckedUpdateInput>
    /**
     * Choose, which roles to update.
     */
    where: rolesWhereUniqueInput
  }

  /**
   * roles updateMany
   */
  export type rolesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update roles.
     */
    data: XOR<rolesUpdateManyMutationInput, rolesUncheckedUpdateManyInput>
    /**
     * Filter which roles to update
     */
    where?: rolesWhereInput
    /**
     * Limit how many roles to update.
     */
    limit?: number
  }

  /**
   * roles upsert
   */
  export type rolesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
    /**
     * The filter to search for the roles to update in case it exists.
     */
    where: rolesWhereUniqueInput
    /**
     * In case the roles found by the `where` argument doesn't exist, create a new roles with this data.
     */
    create: XOR<rolesCreateInput, rolesUncheckedCreateInput>
    /**
     * In case the roles was found with the provided `where` argument, update it with this data.
     */
    update: XOR<rolesUpdateInput, rolesUncheckedUpdateInput>
  }

  /**
   * roles delete
   */
  export type rolesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
    /**
     * Filter which roles to delete.
     */
    where: rolesWhereUniqueInput
  }

  /**
   * roles deleteMany
   */
  export type rolesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which roles to delete
     */
    where?: rolesWhereInput
    /**
     * Limit how many roles to delete.
     */
    limit?: number
  }

  /**
   * roles.usuarios
   */
  export type roles$usuariosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the usuarios
     */
    select?: usuariosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the usuarios
     */
    omit?: usuariosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usuariosInclude<ExtArgs> | null
    where?: usuariosWhereInput
    orderBy?: usuariosOrderByWithRelationInput | usuariosOrderByWithRelationInput[]
    cursor?: usuariosWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UsuariosScalarFieldEnum | UsuariosScalarFieldEnum[]
  }

  /**
   * roles without action
   */
  export type rolesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
  }


  /**
   * Model rutaestacion
   */

  export type AggregateRutaestacion = {
    _count: RutaestacionCountAggregateOutputType | null
    _avg: RutaestacionAvgAggregateOutputType | null
    _sum: RutaestacionSumAggregateOutputType | null
    _min: RutaestacionMinAggregateOutputType | null
    _max: RutaestacionMaxAggregateOutputType | null
  }

  export type RutaestacionAvgAggregateOutputType = {
    idRutaEstacion: number | null
    idRuta: number | null
    idEstacion: number | null
    Orden: number | null
  }

  export type RutaestacionSumAggregateOutputType = {
    idRutaEstacion: number | null
    idRuta: number | null
    idEstacion: number | null
    Orden: number | null
  }

  export type RutaestacionMinAggregateOutputType = {
    idRutaEstacion: number | null
    idRuta: number | null
    idEstacion: number | null
    Orden: number | null
  }

  export type RutaestacionMaxAggregateOutputType = {
    idRutaEstacion: number | null
    idRuta: number | null
    idEstacion: number | null
    Orden: number | null
  }

  export type RutaestacionCountAggregateOutputType = {
    idRutaEstacion: number
    idRuta: number
    idEstacion: number
    Orden: number
    _all: number
  }


  export type RutaestacionAvgAggregateInputType = {
    idRutaEstacion?: true
    idRuta?: true
    idEstacion?: true
    Orden?: true
  }

  export type RutaestacionSumAggregateInputType = {
    idRutaEstacion?: true
    idRuta?: true
    idEstacion?: true
    Orden?: true
  }

  export type RutaestacionMinAggregateInputType = {
    idRutaEstacion?: true
    idRuta?: true
    idEstacion?: true
    Orden?: true
  }

  export type RutaestacionMaxAggregateInputType = {
    idRutaEstacion?: true
    idRuta?: true
    idEstacion?: true
    Orden?: true
  }

  export type RutaestacionCountAggregateInputType = {
    idRutaEstacion?: true
    idRuta?: true
    idEstacion?: true
    Orden?: true
    _all?: true
  }

  export type RutaestacionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which rutaestacion to aggregate.
     */
    where?: rutaestacionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of rutaestacions to fetch.
     */
    orderBy?: rutaestacionOrderByWithRelationInput | rutaestacionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: rutaestacionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` rutaestacions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` rutaestacions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned rutaestacions
    **/
    _count?: true | RutaestacionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RutaestacionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RutaestacionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RutaestacionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RutaestacionMaxAggregateInputType
  }

  export type GetRutaestacionAggregateType<T extends RutaestacionAggregateArgs> = {
        [P in keyof T & keyof AggregateRutaestacion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRutaestacion[P]>
      : GetScalarType<T[P], AggregateRutaestacion[P]>
  }




  export type rutaestacionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: rutaestacionWhereInput
    orderBy?: rutaestacionOrderByWithAggregationInput | rutaestacionOrderByWithAggregationInput[]
    by: RutaestacionScalarFieldEnum[] | RutaestacionScalarFieldEnum
    having?: rutaestacionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RutaestacionCountAggregateInputType | true
    _avg?: RutaestacionAvgAggregateInputType
    _sum?: RutaestacionSumAggregateInputType
    _min?: RutaestacionMinAggregateInputType
    _max?: RutaestacionMaxAggregateInputType
  }

  export type RutaestacionGroupByOutputType = {
    idRutaEstacion: number
    idRuta: number
    idEstacion: number
    Orden: number
    _count: RutaestacionCountAggregateOutputType | null
    _avg: RutaestacionAvgAggregateOutputType | null
    _sum: RutaestacionSumAggregateOutputType | null
    _min: RutaestacionMinAggregateOutputType | null
    _max: RutaestacionMaxAggregateOutputType | null
  }

  type GetRutaestacionGroupByPayload<T extends rutaestacionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RutaestacionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RutaestacionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RutaestacionGroupByOutputType[P]>
            : GetScalarType<T[P], RutaestacionGroupByOutputType[P]>
        }
      >
    >


  export type rutaestacionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idRutaEstacion?: boolean
    idRuta?: boolean
    idEstacion?: boolean
    Orden?: boolean
    estaciones?: boolean | estacionesDefaultArgs<ExtArgs>
    rutas?: boolean | rutasDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rutaestacion"]>



  export type rutaestacionSelectScalar = {
    idRutaEstacion?: boolean
    idRuta?: boolean
    idEstacion?: boolean
    Orden?: boolean
  }

  export type rutaestacionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"idRutaEstacion" | "idRuta" | "idEstacion" | "Orden", ExtArgs["result"]["rutaestacion"]>
  export type rutaestacionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    estaciones?: boolean | estacionesDefaultArgs<ExtArgs>
    rutas?: boolean | rutasDefaultArgs<ExtArgs>
  }

  export type $rutaestacionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "rutaestacion"
    objects: {
      estaciones: Prisma.$estacionesPayload<ExtArgs>
      rutas: Prisma.$rutasPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      idRutaEstacion: number
      idRuta: number
      idEstacion: number
      Orden: number
    }, ExtArgs["result"]["rutaestacion"]>
    composites: {}
  }

  type rutaestacionGetPayload<S extends boolean | null | undefined | rutaestacionDefaultArgs> = $Result.GetResult<Prisma.$rutaestacionPayload, S>

  type rutaestacionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<rutaestacionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RutaestacionCountAggregateInputType | true
    }

  export interface rutaestacionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['rutaestacion'], meta: { name: 'rutaestacion' } }
    /**
     * Find zero or one Rutaestacion that matches the filter.
     * @param {rutaestacionFindUniqueArgs} args - Arguments to find a Rutaestacion
     * @example
     * // Get one Rutaestacion
     * const rutaestacion = await prisma.rutaestacion.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends rutaestacionFindUniqueArgs>(args: SelectSubset<T, rutaestacionFindUniqueArgs<ExtArgs>>): Prisma__rutaestacionClient<$Result.GetResult<Prisma.$rutaestacionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Rutaestacion that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {rutaestacionFindUniqueOrThrowArgs} args - Arguments to find a Rutaestacion
     * @example
     * // Get one Rutaestacion
     * const rutaestacion = await prisma.rutaestacion.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends rutaestacionFindUniqueOrThrowArgs>(args: SelectSubset<T, rutaestacionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__rutaestacionClient<$Result.GetResult<Prisma.$rutaestacionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Rutaestacion that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rutaestacionFindFirstArgs} args - Arguments to find a Rutaestacion
     * @example
     * // Get one Rutaestacion
     * const rutaestacion = await prisma.rutaestacion.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends rutaestacionFindFirstArgs>(args?: SelectSubset<T, rutaestacionFindFirstArgs<ExtArgs>>): Prisma__rutaestacionClient<$Result.GetResult<Prisma.$rutaestacionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Rutaestacion that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rutaestacionFindFirstOrThrowArgs} args - Arguments to find a Rutaestacion
     * @example
     * // Get one Rutaestacion
     * const rutaestacion = await prisma.rutaestacion.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends rutaestacionFindFirstOrThrowArgs>(args?: SelectSubset<T, rutaestacionFindFirstOrThrowArgs<ExtArgs>>): Prisma__rutaestacionClient<$Result.GetResult<Prisma.$rutaestacionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Rutaestacions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rutaestacionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Rutaestacions
     * const rutaestacions = await prisma.rutaestacion.findMany()
     * 
     * // Get first 10 Rutaestacions
     * const rutaestacions = await prisma.rutaestacion.findMany({ take: 10 })
     * 
     * // Only select the `idRutaEstacion`
     * const rutaestacionWithIdRutaEstacionOnly = await prisma.rutaestacion.findMany({ select: { idRutaEstacion: true } })
     * 
     */
    findMany<T extends rutaestacionFindManyArgs>(args?: SelectSubset<T, rutaestacionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$rutaestacionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Rutaestacion.
     * @param {rutaestacionCreateArgs} args - Arguments to create a Rutaestacion.
     * @example
     * // Create one Rutaestacion
     * const Rutaestacion = await prisma.rutaestacion.create({
     *   data: {
     *     // ... data to create a Rutaestacion
     *   }
     * })
     * 
     */
    create<T extends rutaestacionCreateArgs>(args: SelectSubset<T, rutaestacionCreateArgs<ExtArgs>>): Prisma__rutaestacionClient<$Result.GetResult<Prisma.$rutaestacionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Rutaestacions.
     * @param {rutaestacionCreateManyArgs} args - Arguments to create many Rutaestacions.
     * @example
     * // Create many Rutaestacions
     * const rutaestacion = await prisma.rutaestacion.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends rutaestacionCreateManyArgs>(args?: SelectSubset<T, rutaestacionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Rutaestacion.
     * @param {rutaestacionDeleteArgs} args - Arguments to delete one Rutaestacion.
     * @example
     * // Delete one Rutaestacion
     * const Rutaestacion = await prisma.rutaestacion.delete({
     *   where: {
     *     // ... filter to delete one Rutaestacion
     *   }
     * })
     * 
     */
    delete<T extends rutaestacionDeleteArgs>(args: SelectSubset<T, rutaestacionDeleteArgs<ExtArgs>>): Prisma__rutaestacionClient<$Result.GetResult<Prisma.$rutaestacionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Rutaestacion.
     * @param {rutaestacionUpdateArgs} args - Arguments to update one Rutaestacion.
     * @example
     * // Update one Rutaestacion
     * const rutaestacion = await prisma.rutaestacion.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends rutaestacionUpdateArgs>(args: SelectSubset<T, rutaestacionUpdateArgs<ExtArgs>>): Prisma__rutaestacionClient<$Result.GetResult<Prisma.$rutaestacionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Rutaestacions.
     * @param {rutaestacionDeleteManyArgs} args - Arguments to filter Rutaestacions to delete.
     * @example
     * // Delete a few Rutaestacions
     * const { count } = await prisma.rutaestacion.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends rutaestacionDeleteManyArgs>(args?: SelectSubset<T, rutaestacionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Rutaestacions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rutaestacionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Rutaestacions
     * const rutaestacion = await prisma.rutaestacion.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends rutaestacionUpdateManyArgs>(args: SelectSubset<T, rutaestacionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Rutaestacion.
     * @param {rutaestacionUpsertArgs} args - Arguments to update or create a Rutaestacion.
     * @example
     * // Update or create a Rutaestacion
     * const rutaestacion = await prisma.rutaestacion.upsert({
     *   create: {
     *     // ... data to create a Rutaestacion
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Rutaestacion we want to update
     *   }
     * })
     */
    upsert<T extends rutaestacionUpsertArgs>(args: SelectSubset<T, rutaestacionUpsertArgs<ExtArgs>>): Prisma__rutaestacionClient<$Result.GetResult<Prisma.$rutaestacionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Rutaestacions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rutaestacionCountArgs} args - Arguments to filter Rutaestacions to count.
     * @example
     * // Count the number of Rutaestacions
     * const count = await prisma.rutaestacion.count({
     *   where: {
     *     // ... the filter for the Rutaestacions we want to count
     *   }
     * })
    **/
    count<T extends rutaestacionCountArgs>(
      args?: Subset<T, rutaestacionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RutaestacionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Rutaestacion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RutaestacionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RutaestacionAggregateArgs>(args: Subset<T, RutaestacionAggregateArgs>): Prisma.PrismaPromise<GetRutaestacionAggregateType<T>>

    /**
     * Group by Rutaestacion.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rutaestacionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends rutaestacionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: rutaestacionGroupByArgs['orderBy'] }
        : { orderBy?: rutaestacionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, rutaestacionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRutaestacionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the rutaestacion model
   */
  readonly fields: rutaestacionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for rutaestacion.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__rutaestacionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    estaciones<T extends estacionesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, estacionesDefaultArgs<ExtArgs>>): Prisma__estacionesClient<$Result.GetResult<Prisma.$estacionesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    rutas<T extends rutasDefaultArgs<ExtArgs> = {}>(args?: Subset<T, rutasDefaultArgs<ExtArgs>>): Prisma__rutasClient<$Result.GetResult<Prisma.$rutasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the rutaestacion model
   */
  interface rutaestacionFieldRefs {
    readonly idRutaEstacion: FieldRef<"rutaestacion", 'Int'>
    readonly idRuta: FieldRef<"rutaestacion", 'Int'>
    readonly idEstacion: FieldRef<"rutaestacion", 'Int'>
    readonly Orden: FieldRef<"rutaestacion", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * rutaestacion findUnique
   */
  export type rutaestacionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutaestacion
     */
    select?: rutaestacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutaestacion
     */
    omit?: rutaestacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutaestacionInclude<ExtArgs> | null
    /**
     * Filter, which rutaestacion to fetch.
     */
    where: rutaestacionWhereUniqueInput
  }

  /**
   * rutaestacion findUniqueOrThrow
   */
  export type rutaestacionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutaestacion
     */
    select?: rutaestacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutaestacion
     */
    omit?: rutaestacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutaestacionInclude<ExtArgs> | null
    /**
     * Filter, which rutaestacion to fetch.
     */
    where: rutaestacionWhereUniqueInput
  }

  /**
   * rutaestacion findFirst
   */
  export type rutaestacionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutaestacion
     */
    select?: rutaestacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutaestacion
     */
    omit?: rutaestacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutaestacionInclude<ExtArgs> | null
    /**
     * Filter, which rutaestacion to fetch.
     */
    where?: rutaestacionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of rutaestacions to fetch.
     */
    orderBy?: rutaestacionOrderByWithRelationInput | rutaestacionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for rutaestacions.
     */
    cursor?: rutaestacionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` rutaestacions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` rutaestacions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of rutaestacions.
     */
    distinct?: RutaestacionScalarFieldEnum | RutaestacionScalarFieldEnum[]
  }

  /**
   * rutaestacion findFirstOrThrow
   */
  export type rutaestacionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutaestacion
     */
    select?: rutaestacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutaestacion
     */
    omit?: rutaestacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutaestacionInclude<ExtArgs> | null
    /**
     * Filter, which rutaestacion to fetch.
     */
    where?: rutaestacionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of rutaestacions to fetch.
     */
    orderBy?: rutaestacionOrderByWithRelationInput | rutaestacionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for rutaestacions.
     */
    cursor?: rutaestacionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` rutaestacions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` rutaestacions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of rutaestacions.
     */
    distinct?: RutaestacionScalarFieldEnum | RutaestacionScalarFieldEnum[]
  }

  /**
   * rutaestacion findMany
   */
  export type rutaestacionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutaestacion
     */
    select?: rutaestacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutaestacion
     */
    omit?: rutaestacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutaestacionInclude<ExtArgs> | null
    /**
     * Filter, which rutaestacions to fetch.
     */
    where?: rutaestacionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of rutaestacions to fetch.
     */
    orderBy?: rutaestacionOrderByWithRelationInput | rutaestacionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing rutaestacions.
     */
    cursor?: rutaestacionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` rutaestacions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` rutaestacions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of rutaestacions.
     */
    distinct?: RutaestacionScalarFieldEnum | RutaestacionScalarFieldEnum[]
  }

  /**
   * rutaestacion create
   */
  export type rutaestacionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutaestacion
     */
    select?: rutaestacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutaestacion
     */
    omit?: rutaestacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutaestacionInclude<ExtArgs> | null
    /**
     * The data needed to create a rutaestacion.
     */
    data: XOR<rutaestacionCreateInput, rutaestacionUncheckedCreateInput>
  }

  /**
   * rutaestacion createMany
   */
  export type rutaestacionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many rutaestacions.
     */
    data: rutaestacionCreateManyInput | rutaestacionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * rutaestacion update
   */
  export type rutaestacionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutaestacion
     */
    select?: rutaestacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutaestacion
     */
    omit?: rutaestacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutaestacionInclude<ExtArgs> | null
    /**
     * The data needed to update a rutaestacion.
     */
    data: XOR<rutaestacionUpdateInput, rutaestacionUncheckedUpdateInput>
    /**
     * Choose, which rutaestacion to update.
     */
    where: rutaestacionWhereUniqueInput
  }

  /**
   * rutaestacion updateMany
   */
  export type rutaestacionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update rutaestacions.
     */
    data: XOR<rutaestacionUpdateManyMutationInput, rutaestacionUncheckedUpdateManyInput>
    /**
     * Filter which rutaestacions to update
     */
    where?: rutaestacionWhereInput
    /**
     * Limit how many rutaestacions to update.
     */
    limit?: number
  }

  /**
   * rutaestacion upsert
   */
  export type rutaestacionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutaestacion
     */
    select?: rutaestacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutaestacion
     */
    omit?: rutaestacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutaestacionInclude<ExtArgs> | null
    /**
     * The filter to search for the rutaestacion to update in case it exists.
     */
    where: rutaestacionWhereUniqueInput
    /**
     * In case the rutaestacion found by the `where` argument doesn't exist, create a new rutaestacion with this data.
     */
    create: XOR<rutaestacionCreateInput, rutaestacionUncheckedCreateInput>
    /**
     * In case the rutaestacion was found with the provided `where` argument, update it with this data.
     */
    update: XOR<rutaestacionUpdateInput, rutaestacionUncheckedUpdateInput>
  }

  /**
   * rutaestacion delete
   */
  export type rutaestacionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutaestacion
     */
    select?: rutaestacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutaestacion
     */
    omit?: rutaestacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutaestacionInclude<ExtArgs> | null
    /**
     * Filter which rutaestacion to delete.
     */
    where: rutaestacionWhereUniqueInput
  }

  /**
   * rutaestacion deleteMany
   */
  export type rutaestacionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which rutaestacions to delete
     */
    where?: rutaestacionWhereInput
    /**
     * Limit how many rutaestacions to delete.
     */
    limit?: number
  }

  /**
   * rutaestacion without action
   */
  export type rutaestacionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutaestacion
     */
    select?: rutaestacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutaestacion
     */
    omit?: rutaestacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutaestacionInclude<ExtArgs> | null
  }


  /**
   * Model rutas
   */

  export type AggregateRutas = {
    _count: RutasCountAggregateOutputType | null
    _avg: RutasAvgAggregateOutputType | null
    _sum: RutasSumAggregateOutputType | null
    _min: RutasMinAggregateOutputType | null
    _max: RutasMaxAggregateOutputType | null
  }

  export type RutasAvgAggregateOutputType = {
    idRutas: number | null
  }

  export type RutasSumAggregateOutputType = {
    idRutas: number | null
  }

  export type RutasMinAggregateOutputType = {
    idRutas: number | null
    NombreRuta: string | null
  }

  export type RutasMaxAggregateOutputType = {
    idRutas: number | null
    NombreRuta: string | null
  }

  export type RutasCountAggregateOutputType = {
    idRutas: number
    NombreRuta: number
    _all: number
  }


  export type RutasAvgAggregateInputType = {
    idRutas?: true
  }

  export type RutasSumAggregateInputType = {
    idRutas?: true
  }

  export type RutasMinAggregateInputType = {
    idRutas?: true
    NombreRuta?: true
  }

  export type RutasMaxAggregateInputType = {
    idRutas?: true
    NombreRuta?: true
  }

  export type RutasCountAggregateInputType = {
    idRutas?: true
    NombreRuta?: true
    _all?: true
  }

  export type RutasAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which rutas to aggregate.
     */
    where?: rutasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of rutas to fetch.
     */
    orderBy?: rutasOrderByWithRelationInput | rutasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: rutasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` rutas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` rutas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned rutas
    **/
    _count?: true | RutasCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RutasAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RutasSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RutasMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RutasMaxAggregateInputType
  }

  export type GetRutasAggregateType<T extends RutasAggregateArgs> = {
        [P in keyof T & keyof AggregateRutas]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRutas[P]>
      : GetScalarType<T[P], AggregateRutas[P]>
  }




  export type rutasGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: rutasWhereInput
    orderBy?: rutasOrderByWithAggregationInput | rutasOrderByWithAggregationInput[]
    by: RutasScalarFieldEnum[] | RutasScalarFieldEnum
    having?: rutasScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RutasCountAggregateInputType | true
    _avg?: RutasAvgAggregateInputType
    _sum?: RutasSumAggregateInputType
    _min?: RutasMinAggregateInputType
    _max?: RutasMaxAggregateInputType
  }

  export type RutasGroupByOutputType = {
    idRutas: number
    NombreRuta: string
    _count: RutasCountAggregateOutputType | null
    _avg: RutasAvgAggregateOutputType | null
    _sum: RutasSumAggregateOutputType | null
    _min: RutasMinAggregateOutputType | null
    _max: RutasMaxAggregateOutputType | null
  }

  type GetRutasGroupByPayload<T extends rutasGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RutasGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RutasGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RutasGroupByOutputType[P]>
            : GetScalarType<T[P], RutasGroupByOutputType[P]>
        }
      >
    >


  export type rutasSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idRutas?: boolean
    NombreRuta?: boolean
    rutaestacion?: boolean | rutas$rutaestacionArgs<ExtArgs>
    tramoruta?: boolean | rutas$tramorutaArgs<ExtArgs>
    trenruta?: boolean | rutas$trenrutaArgs<ExtArgs>
    _count?: boolean | RutasCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rutas"]>



  export type rutasSelectScalar = {
    idRutas?: boolean
    NombreRuta?: boolean
  }

  export type rutasOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"idRutas" | "NombreRuta", ExtArgs["result"]["rutas"]>
  export type rutasInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rutaestacion?: boolean | rutas$rutaestacionArgs<ExtArgs>
    tramoruta?: boolean | rutas$tramorutaArgs<ExtArgs>
    trenruta?: boolean | rutas$trenrutaArgs<ExtArgs>
    _count?: boolean | RutasCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $rutasPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "rutas"
    objects: {
      rutaestacion: Prisma.$rutaestacionPayload<ExtArgs>[]
      tramoruta: Prisma.$tramorutaPayload<ExtArgs>[]
      trenruta: Prisma.$trenrutaPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      idRutas: number
      NombreRuta: string
    }, ExtArgs["result"]["rutas"]>
    composites: {}
  }

  type rutasGetPayload<S extends boolean | null | undefined | rutasDefaultArgs> = $Result.GetResult<Prisma.$rutasPayload, S>

  type rutasCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<rutasFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RutasCountAggregateInputType | true
    }

  export interface rutasDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['rutas'], meta: { name: 'rutas' } }
    /**
     * Find zero or one Rutas that matches the filter.
     * @param {rutasFindUniqueArgs} args - Arguments to find a Rutas
     * @example
     * // Get one Rutas
     * const rutas = await prisma.rutas.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends rutasFindUniqueArgs>(args: SelectSubset<T, rutasFindUniqueArgs<ExtArgs>>): Prisma__rutasClient<$Result.GetResult<Prisma.$rutasPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Rutas that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {rutasFindUniqueOrThrowArgs} args - Arguments to find a Rutas
     * @example
     * // Get one Rutas
     * const rutas = await prisma.rutas.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends rutasFindUniqueOrThrowArgs>(args: SelectSubset<T, rutasFindUniqueOrThrowArgs<ExtArgs>>): Prisma__rutasClient<$Result.GetResult<Prisma.$rutasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Rutas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rutasFindFirstArgs} args - Arguments to find a Rutas
     * @example
     * // Get one Rutas
     * const rutas = await prisma.rutas.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends rutasFindFirstArgs>(args?: SelectSubset<T, rutasFindFirstArgs<ExtArgs>>): Prisma__rutasClient<$Result.GetResult<Prisma.$rutasPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Rutas that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rutasFindFirstOrThrowArgs} args - Arguments to find a Rutas
     * @example
     * // Get one Rutas
     * const rutas = await prisma.rutas.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends rutasFindFirstOrThrowArgs>(args?: SelectSubset<T, rutasFindFirstOrThrowArgs<ExtArgs>>): Prisma__rutasClient<$Result.GetResult<Prisma.$rutasPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Rutas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rutasFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Rutas
     * const rutas = await prisma.rutas.findMany()
     * 
     * // Get first 10 Rutas
     * const rutas = await prisma.rutas.findMany({ take: 10 })
     * 
     * // Only select the `idRutas`
     * const rutasWithIdRutasOnly = await prisma.rutas.findMany({ select: { idRutas: true } })
     * 
     */
    findMany<T extends rutasFindManyArgs>(args?: SelectSubset<T, rutasFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$rutasPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Rutas.
     * @param {rutasCreateArgs} args - Arguments to create a Rutas.
     * @example
     * // Create one Rutas
     * const Rutas = await prisma.rutas.create({
     *   data: {
     *     // ... data to create a Rutas
     *   }
     * })
     * 
     */
    create<T extends rutasCreateArgs>(args: SelectSubset<T, rutasCreateArgs<ExtArgs>>): Prisma__rutasClient<$Result.GetResult<Prisma.$rutasPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Rutas.
     * @param {rutasCreateManyArgs} args - Arguments to create many Rutas.
     * @example
     * // Create many Rutas
     * const rutas = await prisma.rutas.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends rutasCreateManyArgs>(args?: SelectSubset<T, rutasCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Rutas.
     * @param {rutasDeleteArgs} args - Arguments to delete one Rutas.
     * @example
     * // Delete one Rutas
     * const Rutas = await prisma.rutas.delete({
     *   where: {
     *     // ... filter to delete one Rutas
     *   }
     * })
     * 
     */
    delete<T extends rutasDeleteArgs>(args: SelectSubset<T, rutasDeleteArgs<ExtArgs>>): Prisma__rutasClient<$Result.GetResult<Prisma.$rutasPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Rutas.
     * @param {rutasUpdateArgs} args - Arguments to update one Rutas.
     * @example
     * // Update one Rutas
     * const rutas = await prisma.rutas.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends rutasUpdateArgs>(args: SelectSubset<T, rutasUpdateArgs<ExtArgs>>): Prisma__rutasClient<$Result.GetResult<Prisma.$rutasPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Rutas.
     * @param {rutasDeleteManyArgs} args - Arguments to filter Rutas to delete.
     * @example
     * // Delete a few Rutas
     * const { count } = await prisma.rutas.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends rutasDeleteManyArgs>(args?: SelectSubset<T, rutasDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Rutas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rutasUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Rutas
     * const rutas = await prisma.rutas.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends rutasUpdateManyArgs>(args: SelectSubset<T, rutasUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Rutas.
     * @param {rutasUpsertArgs} args - Arguments to update or create a Rutas.
     * @example
     * // Update or create a Rutas
     * const rutas = await prisma.rutas.upsert({
     *   create: {
     *     // ... data to create a Rutas
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Rutas we want to update
     *   }
     * })
     */
    upsert<T extends rutasUpsertArgs>(args: SelectSubset<T, rutasUpsertArgs<ExtArgs>>): Prisma__rutasClient<$Result.GetResult<Prisma.$rutasPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Rutas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rutasCountArgs} args - Arguments to filter Rutas to count.
     * @example
     * // Count the number of Rutas
     * const count = await prisma.rutas.count({
     *   where: {
     *     // ... the filter for the Rutas we want to count
     *   }
     * })
    **/
    count<T extends rutasCountArgs>(
      args?: Subset<T, rutasCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RutasCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Rutas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RutasAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RutasAggregateArgs>(args: Subset<T, RutasAggregateArgs>): Prisma.PrismaPromise<GetRutasAggregateType<T>>

    /**
     * Group by Rutas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rutasGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends rutasGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: rutasGroupByArgs['orderBy'] }
        : { orderBy?: rutasGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, rutasGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRutasGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the rutas model
   */
  readonly fields: rutasFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for rutas.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__rutasClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    rutaestacion<T extends rutas$rutaestacionArgs<ExtArgs> = {}>(args?: Subset<T, rutas$rutaestacionArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$rutaestacionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    tramoruta<T extends rutas$tramorutaArgs<ExtArgs> = {}>(args?: Subset<T, rutas$tramorutaArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$tramorutaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    trenruta<T extends rutas$trenrutaArgs<ExtArgs> = {}>(args?: Subset<T, rutas$trenrutaArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$trenrutaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the rutas model
   */
  interface rutasFieldRefs {
    readonly idRutas: FieldRef<"rutas", 'Int'>
    readonly NombreRuta: FieldRef<"rutas", 'String'>
  }
    

  // Custom InputTypes
  /**
   * rutas findUnique
   */
  export type rutasFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutas
     */
    select?: rutasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutas
     */
    omit?: rutasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutasInclude<ExtArgs> | null
    /**
     * Filter, which rutas to fetch.
     */
    where: rutasWhereUniqueInput
  }

  /**
   * rutas findUniqueOrThrow
   */
  export type rutasFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutas
     */
    select?: rutasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutas
     */
    omit?: rutasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutasInclude<ExtArgs> | null
    /**
     * Filter, which rutas to fetch.
     */
    where: rutasWhereUniqueInput
  }

  /**
   * rutas findFirst
   */
  export type rutasFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutas
     */
    select?: rutasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutas
     */
    omit?: rutasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutasInclude<ExtArgs> | null
    /**
     * Filter, which rutas to fetch.
     */
    where?: rutasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of rutas to fetch.
     */
    orderBy?: rutasOrderByWithRelationInput | rutasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for rutas.
     */
    cursor?: rutasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` rutas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` rutas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of rutas.
     */
    distinct?: RutasScalarFieldEnum | RutasScalarFieldEnum[]
  }

  /**
   * rutas findFirstOrThrow
   */
  export type rutasFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutas
     */
    select?: rutasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutas
     */
    omit?: rutasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutasInclude<ExtArgs> | null
    /**
     * Filter, which rutas to fetch.
     */
    where?: rutasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of rutas to fetch.
     */
    orderBy?: rutasOrderByWithRelationInput | rutasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for rutas.
     */
    cursor?: rutasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` rutas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` rutas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of rutas.
     */
    distinct?: RutasScalarFieldEnum | RutasScalarFieldEnum[]
  }

  /**
   * rutas findMany
   */
  export type rutasFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutas
     */
    select?: rutasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutas
     */
    omit?: rutasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutasInclude<ExtArgs> | null
    /**
     * Filter, which rutas to fetch.
     */
    where?: rutasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of rutas to fetch.
     */
    orderBy?: rutasOrderByWithRelationInput | rutasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing rutas.
     */
    cursor?: rutasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` rutas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` rutas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of rutas.
     */
    distinct?: RutasScalarFieldEnum | RutasScalarFieldEnum[]
  }

  /**
   * rutas create
   */
  export type rutasCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutas
     */
    select?: rutasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutas
     */
    omit?: rutasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutasInclude<ExtArgs> | null
    /**
     * The data needed to create a rutas.
     */
    data: XOR<rutasCreateInput, rutasUncheckedCreateInput>
  }

  /**
   * rutas createMany
   */
  export type rutasCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many rutas.
     */
    data: rutasCreateManyInput | rutasCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * rutas update
   */
  export type rutasUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutas
     */
    select?: rutasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutas
     */
    omit?: rutasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutasInclude<ExtArgs> | null
    /**
     * The data needed to update a rutas.
     */
    data: XOR<rutasUpdateInput, rutasUncheckedUpdateInput>
    /**
     * Choose, which rutas to update.
     */
    where: rutasWhereUniqueInput
  }

  /**
   * rutas updateMany
   */
  export type rutasUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update rutas.
     */
    data: XOR<rutasUpdateManyMutationInput, rutasUncheckedUpdateManyInput>
    /**
     * Filter which rutas to update
     */
    where?: rutasWhereInput
    /**
     * Limit how many rutas to update.
     */
    limit?: number
  }

  /**
   * rutas upsert
   */
  export type rutasUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutas
     */
    select?: rutasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutas
     */
    omit?: rutasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutasInclude<ExtArgs> | null
    /**
     * The filter to search for the rutas to update in case it exists.
     */
    where: rutasWhereUniqueInput
    /**
     * In case the rutas found by the `where` argument doesn't exist, create a new rutas with this data.
     */
    create: XOR<rutasCreateInput, rutasUncheckedCreateInput>
    /**
     * In case the rutas was found with the provided `where` argument, update it with this data.
     */
    update: XOR<rutasUpdateInput, rutasUncheckedUpdateInput>
  }

  /**
   * rutas delete
   */
  export type rutasDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutas
     */
    select?: rutasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutas
     */
    omit?: rutasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutasInclude<ExtArgs> | null
    /**
     * Filter which rutas to delete.
     */
    where: rutasWhereUniqueInput
  }

  /**
   * rutas deleteMany
   */
  export type rutasDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which rutas to delete
     */
    where?: rutasWhereInput
    /**
     * Limit how many rutas to delete.
     */
    limit?: number
  }

  /**
   * rutas.rutaestacion
   */
  export type rutas$rutaestacionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutaestacion
     */
    select?: rutaestacionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutaestacion
     */
    omit?: rutaestacionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutaestacionInclude<ExtArgs> | null
    where?: rutaestacionWhereInput
    orderBy?: rutaestacionOrderByWithRelationInput | rutaestacionOrderByWithRelationInput[]
    cursor?: rutaestacionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RutaestacionScalarFieldEnum | RutaestacionScalarFieldEnum[]
  }

  /**
   * rutas.tramoruta
   */
  export type rutas$tramorutaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramoruta
     */
    select?: tramorutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramoruta
     */
    omit?: tramorutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tramorutaInclude<ExtArgs> | null
    where?: tramorutaWhereInput
    orderBy?: tramorutaOrderByWithRelationInput | tramorutaOrderByWithRelationInput[]
    cursor?: tramorutaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TramorutaScalarFieldEnum | TramorutaScalarFieldEnum[]
  }

  /**
   * rutas.trenruta
   */
  export type rutas$trenrutaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenruta
     */
    select?: trenrutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenruta
     */
    omit?: trenrutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenrutaInclude<ExtArgs> | null
    where?: trenrutaWhereInput
    orderBy?: trenrutaOrderByWithRelationInput | trenrutaOrderByWithRelationInput[]
    cursor?: trenrutaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TrenrutaScalarFieldEnum | TrenrutaScalarFieldEnum[]
  }

  /**
   * rutas without action
   */
  export type rutasDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutas
     */
    select?: rutasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutas
     */
    omit?: rutasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutasInclude<ExtArgs> | null
  }


  /**
   * Model tramoruta
   */

  export type AggregateTramoruta = {
    _count: TramorutaCountAggregateOutputType | null
    _avg: TramorutaAvgAggregateOutputType | null
    _sum: TramorutaSumAggregateOutputType | null
    _min: TramorutaMinAggregateOutputType | null
    _max: TramorutaMaxAggregateOutputType | null
  }

  export type TramorutaAvgAggregateOutputType = {
    idTramoRuta: number | null
    idRuta: number | null
    idEstacionInicio: number | null
    idEstacionFin: number | null
    distancia_km: Decimal | null
    ordenTramo: number | null
  }

  export type TramorutaSumAggregateOutputType = {
    idTramoRuta: number | null
    idRuta: number | null
    idEstacionInicio: number | null
    idEstacionFin: number | null
    distancia_km: Decimal | null
    ordenTramo: number | null
  }

  export type TramorutaMinAggregateOutputType = {
    idTramoRuta: number | null
    idRuta: number | null
    idEstacionInicio: number | null
    idEstacionFin: number | null
    distancia_km: Decimal | null
    ordenTramo: number | null
  }

  export type TramorutaMaxAggregateOutputType = {
    idTramoRuta: number | null
    idRuta: number | null
    idEstacionInicio: number | null
    idEstacionFin: number | null
    distancia_km: Decimal | null
    ordenTramo: number | null
  }

  export type TramorutaCountAggregateOutputType = {
    idTramoRuta: number
    idRuta: number
    idEstacionInicio: number
    idEstacionFin: number
    distancia_km: number
    ordenTramo: number
    _all: number
  }


  export type TramorutaAvgAggregateInputType = {
    idTramoRuta?: true
    idRuta?: true
    idEstacionInicio?: true
    idEstacionFin?: true
    distancia_km?: true
    ordenTramo?: true
  }

  export type TramorutaSumAggregateInputType = {
    idTramoRuta?: true
    idRuta?: true
    idEstacionInicio?: true
    idEstacionFin?: true
    distancia_km?: true
    ordenTramo?: true
  }

  export type TramorutaMinAggregateInputType = {
    idTramoRuta?: true
    idRuta?: true
    idEstacionInicio?: true
    idEstacionFin?: true
    distancia_km?: true
    ordenTramo?: true
  }

  export type TramorutaMaxAggregateInputType = {
    idTramoRuta?: true
    idRuta?: true
    idEstacionInicio?: true
    idEstacionFin?: true
    distancia_km?: true
    ordenTramo?: true
  }

  export type TramorutaCountAggregateInputType = {
    idTramoRuta?: true
    idRuta?: true
    idEstacionInicio?: true
    idEstacionFin?: true
    distancia_km?: true
    ordenTramo?: true
    _all?: true
  }

  export type TramorutaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which tramoruta to aggregate.
     */
    where?: tramorutaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tramorutas to fetch.
     */
    orderBy?: tramorutaOrderByWithRelationInput | tramorutaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: tramorutaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tramorutas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tramorutas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned tramorutas
    **/
    _count?: true | TramorutaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TramorutaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TramorutaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TramorutaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TramorutaMaxAggregateInputType
  }

  export type GetTramorutaAggregateType<T extends TramorutaAggregateArgs> = {
        [P in keyof T & keyof AggregateTramoruta]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTramoruta[P]>
      : GetScalarType<T[P], AggregateTramoruta[P]>
  }




  export type tramorutaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: tramorutaWhereInput
    orderBy?: tramorutaOrderByWithAggregationInput | tramorutaOrderByWithAggregationInput[]
    by: TramorutaScalarFieldEnum[] | TramorutaScalarFieldEnum
    having?: tramorutaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TramorutaCountAggregateInputType | true
    _avg?: TramorutaAvgAggregateInputType
    _sum?: TramorutaSumAggregateInputType
    _min?: TramorutaMinAggregateInputType
    _max?: TramorutaMaxAggregateInputType
  }

  export type TramorutaGroupByOutputType = {
    idTramoRuta: number
    idRuta: number
    idEstacionInicio: number
    idEstacionFin: number
    distancia_km: Decimal
    ordenTramo: number
    _count: TramorutaCountAggregateOutputType | null
    _avg: TramorutaAvgAggregateOutputType | null
    _sum: TramorutaSumAggregateOutputType | null
    _min: TramorutaMinAggregateOutputType | null
    _max: TramorutaMaxAggregateOutputType | null
  }

  type GetTramorutaGroupByPayload<T extends tramorutaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TramorutaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TramorutaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TramorutaGroupByOutputType[P]>
            : GetScalarType<T[P], TramorutaGroupByOutputType[P]>
        }
      >
    >


  export type tramorutaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idTramoRuta?: boolean
    idRuta?: boolean
    idEstacionInicio?: boolean
    idEstacionFin?: boolean
    distancia_km?: boolean
    ordenTramo?: boolean
    eventotramo?: boolean | tramoruta$eventotramoArgs<ExtArgs>
    EstacionFin?: boolean | estacionesDefaultArgs<ExtArgs>
    EstacionInicio?: boolean | estacionesDefaultArgs<ExtArgs>
    rutas?: boolean | rutasDefaultArgs<ExtArgs>
    _count?: boolean | TramorutaCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tramoruta"]>



  export type tramorutaSelectScalar = {
    idTramoRuta?: boolean
    idRuta?: boolean
    idEstacionInicio?: boolean
    idEstacionFin?: boolean
    distancia_km?: boolean
    ordenTramo?: boolean
  }

  export type tramorutaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"idTramoRuta" | "idRuta" | "idEstacionInicio" | "idEstacionFin" | "distancia_km" | "ordenTramo", ExtArgs["result"]["tramoruta"]>
  export type tramorutaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    eventotramo?: boolean | tramoruta$eventotramoArgs<ExtArgs>
    EstacionFin?: boolean | estacionesDefaultArgs<ExtArgs>
    EstacionInicio?: boolean | estacionesDefaultArgs<ExtArgs>
    rutas?: boolean | rutasDefaultArgs<ExtArgs>
    _count?: boolean | TramorutaCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $tramorutaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "tramoruta"
    objects: {
      eventotramo: Prisma.$eventotramoPayload<ExtArgs>[]
      EstacionFin: Prisma.$estacionesPayload<ExtArgs>
      EstacionInicio: Prisma.$estacionesPayload<ExtArgs>
      rutas: Prisma.$rutasPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      idTramoRuta: number
      idRuta: number
      idEstacionInicio: number
      idEstacionFin: number
      distancia_km: Prisma.Decimal
      ordenTramo: number
    }, ExtArgs["result"]["tramoruta"]>
    composites: {}
  }

  type tramorutaGetPayload<S extends boolean | null | undefined | tramorutaDefaultArgs> = $Result.GetResult<Prisma.$tramorutaPayload, S>

  type tramorutaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<tramorutaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TramorutaCountAggregateInputType | true
    }

  export interface tramorutaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['tramoruta'], meta: { name: 'tramoruta' } }
    /**
     * Find zero or one Tramoruta that matches the filter.
     * @param {tramorutaFindUniqueArgs} args - Arguments to find a Tramoruta
     * @example
     * // Get one Tramoruta
     * const tramoruta = await prisma.tramoruta.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends tramorutaFindUniqueArgs>(args: SelectSubset<T, tramorutaFindUniqueArgs<ExtArgs>>): Prisma__tramorutaClient<$Result.GetResult<Prisma.$tramorutaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Tramoruta that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {tramorutaFindUniqueOrThrowArgs} args - Arguments to find a Tramoruta
     * @example
     * // Get one Tramoruta
     * const tramoruta = await prisma.tramoruta.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends tramorutaFindUniqueOrThrowArgs>(args: SelectSubset<T, tramorutaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__tramorutaClient<$Result.GetResult<Prisma.$tramorutaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Tramoruta that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tramorutaFindFirstArgs} args - Arguments to find a Tramoruta
     * @example
     * // Get one Tramoruta
     * const tramoruta = await prisma.tramoruta.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends tramorutaFindFirstArgs>(args?: SelectSubset<T, tramorutaFindFirstArgs<ExtArgs>>): Prisma__tramorutaClient<$Result.GetResult<Prisma.$tramorutaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Tramoruta that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tramorutaFindFirstOrThrowArgs} args - Arguments to find a Tramoruta
     * @example
     * // Get one Tramoruta
     * const tramoruta = await prisma.tramoruta.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends tramorutaFindFirstOrThrowArgs>(args?: SelectSubset<T, tramorutaFindFirstOrThrowArgs<ExtArgs>>): Prisma__tramorutaClient<$Result.GetResult<Prisma.$tramorutaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Tramorutas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tramorutaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Tramorutas
     * const tramorutas = await prisma.tramoruta.findMany()
     * 
     * // Get first 10 Tramorutas
     * const tramorutas = await prisma.tramoruta.findMany({ take: 10 })
     * 
     * // Only select the `idTramoRuta`
     * const tramorutaWithIdTramoRutaOnly = await prisma.tramoruta.findMany({ select: { idTramoRuta: true } })
     * 
     */
    findMany<T extends tramorutaFindManyArgs>(args?: SelectSubset<T, tramorutaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$tramorutaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Tramoruta.
     * @param {tramorutaCreateArgs} args - Arguments to create a Tramoruta.
     * @example
     * // Create one Tramoruta
     * const Tramoruta = await prisma.tramoruta.create({
     *   data: {
     *     // ... data to create a Tramoruta
     *   }
     * })
     * 
     */
    create<T extends tramorutaCreateArgs>(args: SelectSubset<T, tramorutaCreateArgs<ExtArgs>>): Prisma__tramorutaClient<$Result.GetResult<Prisma.$tramorutaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Tramorutas.
     * @param {tramorutaCreateManyArgs} args - Arguments to create many Tramorutas.
     * @example
     * // Create many Tramorutas
     * const tramoruta = await prisma.tramoruta.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends tramorutaCreateManyArgs>(args?: SelectSubset<T, tramorutaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Tramoruta.
     * @param {tramorutaDeleteArgs} args - Arguments to delete one Tramoruta.
     * @example
     * // Delete one Tramoruta
     * const Tramoruta = await prisma.tramoruta.delete({
     *   where: {
     *     // ... filter to delete one Tramoruta
     *   }
     * })
     * 
     */
    delete<T extends tramorutaDeleteArgs>(args: SelectSubset<T, tramorutaDeleteArgs<ExtArgs>>): Prisma__tramorutaClient<$Result.GetResult<Prisma.$tramorutaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Tramoruta.
     * @param {tramorutaUpdateArgs} args - Arguments to update one Tramoruta.
     * @example
     * // Update one Tramoruta
     * const tramoruta = await prisma.tramoruta.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends tramorutaUpdateArgs>(args: SelectSubset<T, tramorutaUpdateArgs<ExtArgs>>): Prisma__tramorutaClient<$Result.GetResult<Prisma.$tramorutaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Tramorutas.
     * @param {tramorutaDeleteManyArgs} args - Arguments to filter Tramorutas to delete.
     * @example
     * // Delete a few Tramorutas
     * const { count } = await prisma.tramoruta.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends tramorutaDeleteManyArgs>(args?: SelectSubset<T, tramorutaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tramorutas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tramorutaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Tramorutas
     * const tramoruta = await prisma.tramoruta.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends tramorutaUpdateManyArgs>(args: SelectSubset<T, tramorutaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Tramoruta.
     * @param {tramorutaUpsertArgs} args - Arguments to update or create a Tramoruta.
     * @example
     * // Update or create a Tramoruta
     * const tramoruta = await prisma.tramoruta.upsert({
     *   create: {
     *     // ... data to create a Tramoruta
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Tramoruta we want to update
     *   }
     * })
     */
    upsert<T extends tramorutaUpsertArgs>(args: SelectSubset<T, tramorutaUpsertArgs<ExtArgs>>): Prisma__tramorutaClient<$Result.GetResult<Prisma.$tramorutaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Tramorutas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tramorutaCountArgs} args - Arguments to filter Tramorutas to count.
     * @example
     * // Count the number of Tramorutas
     * const count = await prisma.tramoruta.count({
     *   where: {
     *     // ... the filter for the Tramorutas we want to count
     *   }
     * })
    **/
    count<T extends tramorutaCountArgs>(
      args?: Subset<T, tramorutaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TramorutaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Tramoruta.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TramorutaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TramorutaAggregateArgs>(args: Subset<T, TramorutaAggregateArgs>): Prisma.PrismaPromise<GetTramorutaAggregateType<T>>

    /**
     * Group by Tramoruta.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tramorutaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends tramorutaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: tramorutaGroupByArgs['orderBy'] }
        : { orderBy?: tramorutaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, tramorutaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTramorutaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the tramoruta model
   */
  readonly fields: tramorutaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for tramoruta.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__tramorutaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    eventotramo<T extends tramoruta$eventotramoArgs<ExtArgs> = {}>(args?: Subset<T, tramoruta$eventotramoArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$eventotramoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    EstacionFin<T extends estacionesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, estacionesDefaultArgs<ExtArgs>>): Prisma__estacionesClient<$Result.GetResult<Prisma.$estacionesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    EstacionInicio<T extends estacionesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, estacionesDefaultArgs<ExtArgs>>): Prisma__estacionesClient<$Result.GetResult<Prisma.$estacionesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    rutas<T extends rutasDefaultArgs<ExtArgs> = {}>(args?: Subset<T, rutasDefaultArgs<ExtArgs>>): Prisma__rutasClient<$Result.GetResult<Prisma.$rutasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the tramoruta model
   */
  interface tramorutaFieldRefs {
    readonly idTramoRuta: FieldRef<"tramoruta", 'Int'>
    readonly idRuta: FieldRef<"tramoruta", 'Int'>
    readonly idEstacionInicio: FieldRef<"tramoruta", 'Int'>
    readonly idEstacionFin: FieldRef<"tramoruta", 'Int'>
    readonly distancia_km: FieldRef<"tramoruta", 'Decimal'>
    readonly ordenTramo: FieldRef<"tramoruta", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * tramoruta findUnique
   */
  export type tramorutaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramoruta
     */
    select?: tramorutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramoruta
     */
    omit?: tramorutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tramorutaInclude<ExtArgs> | null
    /**
     * Filter, which tramoruta to fetch.
     */
    where: tramorutaWhereUniqueInput
  }

  /**
   * tramoruta findUniqueOrThrow
   */
  export type tramorutaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramoruta
     */
    select?: tramorutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramoruta
     */
    omit?: tramorutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tramorutaInclude<ExtArgs> | null
    /**
     * Filter, which tramoruta to fetch.
     */
    where: tramorutaWhereUniqueInput
  }

  /**
   * tramoruta findFirst
   */
  export type tramorutaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramoruta
     */
    select?: tramorutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramoruta
     */
    omit?: tramorutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tramorutaInclude<ExtArgs> | null
    /**
     * Filter, which tramoruta to fetch.
     */
    where?: tramorutaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tramorutas to fetch.
     */
    orderBy?: tramorutaOrderByWithRelationInput | tramorutaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for tramorutas.
     */
    cursor?: tramorutaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tramorutas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tramorutas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of tramorutas.
     */
    distinct?: TramorutaScalarFieldEnum | TramorutaScalarFieldEnum[]
  }

  /**
   * tramoruta findFirstOrThrow
   */
  export type tramorutaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramoruta
     */
    select?: tramorutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramoruta
     */
    omit?: tramorutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tramorutaInclude<ExtArgs> | null
    /**
     * Filter, which tramoruta to fetch.
     */
    where?: tramorutaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tramorutas to fetch.
     */
    orderBy?: tramorutaOrderByWithRelationInput | tramorutaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for tramorutas.
     */
    cursor?: tramorutaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tramorutas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tramorutas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of tramorutas.
     */
    distinct?: TramorutaScalarFieldEnum | TramorutaScalarFieldEnum[]
  }

  /**
   * tramoruta findMany
   */
  export type tramorutaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramoruta
     */
    select?: tramorutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramoruta
     */
    omit?: tramorutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tramorutaInclude<ExtArgs> | null
    /**
     * Filter, which tramorutas to fetch.
     */
    where?: tramorutaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tramorutas to fetch.
     */
    orderBy?: tramorutaOrderByWithRelationInput | tramorutaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing tramorutas.
     */
    cursor?: tramorutaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tramorutas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tramorutas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of tramorutas.
     */
    distinct?: TramorutaScalarFieldEnum | TramorutaScalarFieldEnum[]
  }

  /**
   * tramoruta create
   */
  export type tramorutaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramoruta
     */
    select?: tramorutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramoruta
     */
    omit?: tramorutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tramorutaInclude<ExtArgs> | null
    /**
     * The data needed to create a tramoruta.
     */
    data: XOR<tramorutaCreateInput, tramorutaUncheckedCreateInput>
  }

  /**
   * tramoruta createMany
   */
  export type tramorutaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many tramorutas.
     */
    data: tramorutaCreateManyInput | tramorutaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * tramoruta update
   */
  export type tramorutaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramoruta
     */
    select?: tramorutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramoruta
     */
    omit?: tramorutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tramorutaInclude<ExtArgs> | null
    /**
     * The data needed to update a tramoruta.
     */
    data: XOR<tramorutaUpdateInput, tramorutaUncheckedUpdateInput>
    /**
     * Choose, which tramoruta to update.
     */
    where: tramorutaWhereUniqueInput
  }

  /**
   * tramoruta updateMany
   */
  export type tramorutaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update tramorutas.
     */
    data: XOR<tramorutaUpdateManyMutationInput, tramorutaUncheckedUpdateManyInput>
    /**
     * Filter which tramorutas to update
     */
    where?: tramorutaWhereInput
    /**
     * Limit how many tramorutas to update.
     */
    limit?: number
  }

  /**
   * tramoruta upsert
   */
  export type tramorutaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramoruta
     */
    select?: tramorutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramoruta
     */
    omit?: tramorutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tramorutaInclude<ExtArgs> | null
    /**
     * The filter to search for the tramoruta to update in case it exists.
     */
    where: tramorutaWhereUniqueInput
    /**
     * In case the tramoruta found by the `where` argument doesn't exist, create a new tramoruta with this data.
     */
    create: XOR<tramorutaCreateInput, tramorutaUncheckedCreateInput>
    /**
     * In case the tramoruta was found with the provided `where` argument, update it with this data.
     */
    update: XOR<tramorutaUpdateInput, tramorutaUncheckedUpdateInput>
  }

  /**
   * tramoruta delete
   */
  export type tramorutaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramoruta
     */
    select?: tramorutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramoruta
     */
    omit?: tramorutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tramorutaInclude<ExtArgs> | null
    /**
     * Filter which tramoruta to delete.
     */
    where: tramorutaWhereUniqueInput
  }

  /**
   * tramoruta deleteMany
   */
  export type tramorutaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which tramorutas to delete
     */
    where?: tramorutaWhereInput
    /**
     * Limit how many tramorutas to delete.
     */
    limit?: number
  }

  /**
   * tramoruta.eventotramo
   */
  export type tramoruta$eventotramoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the eventotramo
     */
    select?: eventotramoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the eventotramo
     */
    omit?: eventotramoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: eventotramoInclude<ExtArgs> | null
    where?: eventotramoWhereInput
    orderBy?: eventotramoOrderByWithRelationInput | eventotramoOrderByWithRelationInput[]
    cursor?: eventotramoWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EventotramoScalarFieldEnum | EventotramoScalarFieldEnum[]
  }

  /**
   * tramoruta without action
   */
  export type tramorutaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramoruta
     */
    select?: tramorutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramoruta
     */
    omit?: tramorutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tramorutaInclude<ExtArgs> | null
  }


  /**
   * Model tramo_reserva
   */

  export type AggregateTramo_reserva = {
    _count: Tramo_reservaCountAggregateOutputType | null
    _avg: Tramo_reservaAvgAggregateOutputType | null
    _sum: Tramo_reservaSumAggregateOutputType | null
    _min: Tramo_reservaMinAggregateOutputType | null
    _max: Tramo_reservaMaxAggregateOutputType | null
  }

  export type Tramo_reservaAvgAggregateOutputType = {
    origen: number | null
    destino: number | null
  }

  export type Tramo_reservaSumAggregateOutputType = {
    origen: number | null
    destino: number | null
  }

  export type Tramo_reservaMinAggregateOutputType = {
    origen: number | null
    destino: number | null
    ocupadoHasta: Date | null
  }

  export type Tramo_reservaMaxAggregateOutputType = {
    origen: number | null
    destino: number | null
    ocupadoHasta: Date | null
  }

  export type Tramo_reservaCountAggregateOutputType = {
    origen: number
    destino: number
    ocupadoHasta: number
    _all: number
  }


  export type Tramo_reservaAvgAggregateInputType = {
    origen?: true
    destino?: true
  }

  export type Tramo_reservaSumAggregateInputType = {
    origen?: true
    destino?: true
  }

  export type Tramo_reservaMinAggregateInputType = {
    origen?: true
    destino?: true
    ocupadoHasta?: true
  }

  export type Tramo_reservaMaxAggregateInputType = {
    origen?: true
    destino?: true
    ocupadoHasta?: true
  }

  export type Tramo_reservaCountAggregateInputType = {
    origen?: true
    destino?: true
    ocupadoHasta?: true
    _all?: true
  }

  export type Tramo_reservaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which tramo_reserva to aggregate.
     */
    where?: tramo_reservaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tramo_reservas to fetch.
     */
    orderBy?: tramo_reservaOrderByWithRelationInput | tramo_reservaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: tramo_reservaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tramo_reservas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tramo_reservas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned tramo_reservas
    **/
    _count?: true | Tramo_reservaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Tramo_reservaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Tramo_reservaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Tramo_reservaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Tramo_reservaMaxAggregateInputType
  }

  export type GetTramo_reservaAggregateType<T extends Tramo_reservaAggregateArgs> = {
        [P in keyof T & keyof AggregateTramo_reserva]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTramo_reserva[P]>
      : GetScalarType<T[P], AggregateTramo_reserva[P]>
  }




  export type tramo_reservaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: tramo_reservaWhereInput
    orderBy?: tramo_reservaOrderByWithAggregationInput | tramo_reservaOrderByWithAggregationInput[]
    by: Tramo_reservaScalarFieldEnum[] | Tramo_reservaScalarFieldEnum
    having?: tramo_reservaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Tramo_reservaCountAggregateInputType | true
    _avg?: Tramo_reservaAvgAggregateInputType
    _sum?: Tramo_reservaSumAggregateInputType
    _min?: Tramo_reservaMinAggregateInputType
    _max?: Tramo_reservaMaxAggregateInputType
  }

  export type Tramo_reservaGroupByOutputType = {
    origen: number
    destino: number
    ocupadoHasta: Date
    _count: Tramo_reservaCountAggregateOutputType | null
    _avg: Tramo_reservaAvgAggregateOutputType | null
    _sum: Tramo_reservaSumAggregateOutputType | null
    _min: Tramo_reservaMinAggregateOutputType | null
    _max: Tramo_reservaMaxAggregateOutputType | null
  }

  type GetTramo_reservaGroupByPayload<T extends tramo_reservaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Tramo_reservaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Tramo_reservaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Tramo_reservaGroupByOutputType[P]>
            : GetScalarType<T[P], Tramo_reservaGroupByOutputType[P]>
        }
      >
    >


  export type tramo_reservaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    origen?: boolean
    destino?: boolean
    ocupadoHasta?: boolean
  }, ExtArgs["result"]["tramo_reserva"]>



  export type tramo_reservaSelectScalar = {
    origen?: boolean
    destino?: boolean
    ocupadoHasta?: boolean
  }

  export type tramo_reservaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"origen" | "destino" | "ocupadoHasta", ExtArgs["result"]["tramo_reserva"]>

  export type $tramo_reservaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "tramo_reserva"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      origen: number
      destino: number
      ocupadoHasta: Date
    }, ExtArgs["result"]["tramo_reserva"]>
    composites: {}
  }

  type tramo_reservaGetPayload<S extends boolean | null | undefined | tramo_reservaDefaultArgs> = $Result.GetResult<Prisma.$tramo_reservaPayload, S>

  type tramo_reservaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<tramo_reservaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Tramo_reservaCountAggregateInputType | true
    }

  export interface tramo_reservaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['tramo_reserva'], meta: { name: 'tramo_reserva' } }
    /**
     * Find zero or one Tramo_reserva that matches the filter.
     * @param {tramo_reservaFindUniqueArgs} args - Arguments to find a Tramo_reserva
     * @example
     * // Get one Tramo_reserva
     * const tramo_reserva = await prisma.tramo_reserva.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends tramo_reservaFindUniqueArgs>(args: SelectSubset<T, tramo_reservaFindUniqueArgs<ExtArgs>>): Prisma__tramo_reservaClient<$Result.GetResult<Prisma.$tramo_reservaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Tramo_reserva that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {tramo_reservaFindUniqueOrThrowArgs} args - Arguments to find a Tramo_reserva
     * @example
     * // Get one Tramo_reserva
     * const tramo_reserva = await prisma.tramo_reserva.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends tramo_reservaFindUniqueOrThrowArgs>(args: SelectSubset<T, tramo_reservaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__tramo_reservaClient<$Result.GetResult<Prisma.$tramo_reservaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Tramo_reserva that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tramo_reservaFindFirstArgs} args - Arguments to find a Tramo_reserva
     * @example
     * // Get one Tramo_reserva
     * const tramo_reserva = await prisma.tramo_reserva.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends tramo_reservaFindFirstArgs>(args?: SelectSubset<T, tramo_reservaFindFirstArgs<ExtArgs>>): Prisma__tramo_reservaClient<$Result.GetResult<Prisma.$tramo_reservaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Tramo_reserva that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tramo_reservaFindFirstOrThrowArgs} args - Arguments to find a Tramo_reserva
     * @example
     * // Get one Tramo_reserva
     * const tramo_reserva = await prisma.tramo_reserva.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends tramo_reservaFindFirstOrThrowArgs>(args?: SelectSubset<T, tramo_reservaFindFirstOrThrowArgs<ExtArgs>>): Prisma__tramo_reservaClient<$Result.GetResult<Prisma.$tramo_reservaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Tramo_reservas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tramo_reservaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Tramo_reservas
     * const tramo_reservas = await prisma.tramo_reserva.findMany()
     * 
     * // Get first 10 Tramo_reservas
     * const tramo_reservas = await prisma.tramo_reserva.findMany({ take: 10 })
     * 
     * // Only select the `origen`
     * const tramo_reservaWithOrigenOnly = await prisma.tramo_reserva.findMany({ select: { origen: true } })
     * 
     */
    findMany<T extends tramo_reservaFindManyArgs>(args?: SelectSubset<T, tramo_reservaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$tramo_reservaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Tramo_reserva.
     * @param {tramo_reservaCreateArgs} args - Arguments to create a Tramo_reserva.
     * @example
     * // Create one Tramo_reserva
     * const Tramo_reserva = await prisma.tramo_reserva.create({
     *   data: {
     *     // ... data to create a Tramo_reserva
     *   }
     * })
     * 
     */
    create<T extends tramo_reservaCreateArgs>(args: SelectSubset<T, tramo_reservaCreateArgs<ExtArgs>>): Prisma__tramo_reservaClient<$Result.GetResult<Prisma.$tramo_reservaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Tramo_reservas.
     * @param {tramo_reservaCreateManyArgs} args - Arguments to create many Tramo_reservas.
     * @example
     * // Create many Tramo_reservas
     * const tramo_reserva = await prisma.tramo_reserva.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends tramo_reservaCreateManyArgs>(args?: SelectSubset<T, tramo_reservaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Tramo_reserva.
     * @param {tramo_reservaDeleteArgs} args - Arguments to delete one Tramo_reserva.
     * @example
     * // Delete one Tramo_reserva
     * const Tramo_reserva = await prisma.tramo_reserva.delete({
     *   where: {
     *     // ... filter to delete one Tramo_reserva
     *   }
     * })
     * 
     */
    delete<T extends tramo_reservaDeleteArgs>(args: SelectSubset<T, tramo_reservaDeleteArgs<ExtArgs>>): Prisma__tramo_reservaClient<$Result.GetResult<Prisma.$tramo_reservaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Tramo_reserva.
     * @param {tramo_reservaUpdateArgs} args - Arguments to update one Tramo_reserva.
     * @example
     * // Update one Tramo_reserva
     * const tramo_reserva = await prisma.tramo_reserva.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends tramo_reservaUpdateArgs>(args: SelectSubset<T, tramo_reservaUpdateArgs<ExtArgs>>): Prisma__tramo_reservaClient<$Result.GetResult<Prisma.$tramo_reservaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Tramo_reservas.
     * @param {tramo_reservaDeleteManyArgs} args - Arguments to filter Tramo_reservas to delete.
     * @example
     * // Delete a few Tramo_reservas
     * const { count } = await prisma.tramo_reserva.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends tramo_reservaDeleteManyArgs>(args?: SelectSubset<T, tramo_reservaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tramo_reservas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tramo_reservaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Tramo_reservas
     * const tramo_reserva = await prisma.tramo_reserva.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends tramo_reservaUpdateManyArgs>(args: SelectSubset<T, tramo_reservaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Tramo_reserva.
     * @param {tramo_reservaUpsertArgs} args - Arguments to update or create a Tramo_reserva.
     * @example
     * // Update or create a Tramo_reserva
     * const tramo_reserva = await prisma.tramo_reserva.upsert({
     *   create: {
     *     // ... data to create a Tramo_reserva
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Tramo_reserva we want to update
     *   }
     * })
     */
    upsert<T extends tramo_reservaUpsertArgs>(args: SelectSubset<T, tramo_reservaUpsertArgs<ExtArgs>>): Prisma__tramo_reservaClient<$Result.GetResult<Prisma.$tramo_reservaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Tramo_reservas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tramo_reservaCountArgs} args - Arguments to filter Tramo_reservas to count.
     * @example
     * // Count the number of Tramo_reservas
     * const count = await prisma.tramo_reserva.count({
     *   where: {
     *     // ... the filter for the Tramo_reservas we want to count
     *   }
     * })
    **/
    count<T extends tramo_reservaCountArgs>(
      args?: Subset<T, tramo_reservaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Tramo_reservaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Tramo_reserva.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Tramo_reservaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Tramo_reservaAggregateArgs>(args: Subset<T, Tramo_reservaAggregateArgs>): Prisma.PrismaPromise<GetTramo_reservaAggregateType<T>>

    /**
     * Group by Tramo_reserva.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tramo_reservaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends tramo_reservaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: tramo_reservaGroupByArgs['orderBy'] }
        : { orderBy?: tramo_reservaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, tramo_reservaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTramo_reservaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the tramo_reserva model
   */
  readonly fields: tramo_reservaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for tramo_reserva.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__tramo_reservaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the tramo_reserva model
   */
  interface tramo_reservaFieldRefs {
    readonly origen: FieldRef<"tramo_reserva", 'Int'>
    readonly destino: FieldRef<"tramo_reserva", 'Int'>
    readonly ocupadoHasta: FieldRef<"tramo_reserva", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * tramo_reserva findUnique
   */
  export type tramo_reservaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramo_reserva
     */
    select?: tramo_reservaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramo_reserva
     */
    omit?: tramo_reservaOmit<ExtArgs> | null
    /**
     * Filter, which tramo_reserva to fetch.
     */
    where: tramo_reservaWhereUniqueInput
  }

  /**
   * tramo_reserva findUniqueOrThrow
   */
  export type tramo_reservaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramo_reserva
     */
    select?: tramo_reservaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramo_reserva
     */
    omit?: tramo_reservaOmit<ExtArgs> | null
    /**
     * Filter, which tramo_reserva to fetch.
     */
    where: tramo_reservaWhereUniqueInput
  }

  /**
   * tramo_reserva findFirst
   */
  export type tramo_reservaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramo_reserva
     */
    select?: tramo_reservaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramo_reserva
     */
    omit?: tramo_reservaOmit<ExtArgs> | null
    /**
     * Filter, which tramo_reserva to fetch.
     */
    where?: tramo_reservaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tramo_reservas to fetch.
     */
    orderBy?: tramo_reservaOrderByWithRelationInput | tramo_reservaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for tramo_reservas.
     */
    cursor?: tramo_reservaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tramo_reservas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tramo_reservas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of tramo_reservas.
     */
    distinct?: Tramo_reservaScalarFieldEnum | Tramo_reservaScalarFieldEnum[]
  }

  /**
   * tramo_reserva findFirstOrThrow
   */
  export type tramo_reservaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramo_reserva
     */
    select?: tramo_reservaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramo_reserva
     */
    omit?: tramo_reservaOmit<ExtArgs> | null
    /**
     * Filter, which tramo_reserva to fetch.
     */
    where?: tramo_reservaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tramo_reservas to fetch.
     */
    orderBy?: tramo_reservaOrderByWithRelationInput | tramo_reservaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for tramo_reservas.
     */
    cursor?: tramo_reservaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tramo_reservas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tramo_reservas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of tramo_reservas.
     */
    distinct?: Tramo_reservaScalarFieldEnum | Tramo_reservaScalarFieldEnum[]
  }

  /**
   * tramo_reserva findMany
   */
  export type tramo_reservaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramo_reserva
     */
    select?: tramo_reservaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramo_reserva
     */
    omit?: tramo_reservaOmit<ExtArgs> | null
    /**
     * Filter, which tramo_reservas to fetch.
     */
    where?: tramo_reservaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tramo_reservas to fetch.
     */
    orderBy?: tramo_reservaOrderByWithRelationInput | tramo_reservaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing tramo_reservas.
     */
    cursor?: tramo_reservaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tramo_reservas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tramo_reservas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of tramo_reservas.
     */
    distinct?: Tramo_reservaScalarFieldEnum | Tramo_reservaScalarFieldEnum[]
  }

  /**
   * tramo_reserva create
   */
  export type tramo_reservaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramo_reserva
     */
    select?: tramo_reservaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramo_reserva
     */
    omit?: tramo_reservaOmit<ExtArgs> | null
    /**
     * The data needed to create a tramo_reserva.
     */
    data: XOR<tramo_reservaCreateInput, tramo_reservaUncheckedCreateInput>
  }

  /**
   * tramo_reserva createMany
   */
  export type tramo_reservaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many tramo_reservas.
     */
    data: tramo_reservaCreateManyInput | tramo_reservaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * tramo_reserva update
   */
  export type tramo_reservaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramo_reserva
     */
    select?: tramo_reservaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramo_reserva
     */
    omit?: tramo_reservaOmit<ExtArgs> | null
    /**
     * The data needed to update a tramo_reserva.
     */
    data: XOR<tramo_reservaUpdateInput, tramo_reservaUncheckedUpdateInput>
    /**
     * Choose, which tramo_reserva to update.
     */
    where: tramo_reservaWhereUniqueInput
  }

  /**
   * tramo_reserva updateMany
   */
  export type tramo_reservaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update tramo_reservas.
     */
    data: XOR<tramo_reservaUpdateManyMutationInput, tramo_reservaUncheckedUpdateManyInput>
    /**
     * Filter which tramo_reservas to update
     */
    where?: tramo_reservaWhereInput
    /**
     * Limit how many tramo_reservas to update.
     */
    limit?: number
  }

  /**
   * tramo_reserva upsert
   */
  export type tramo_reservaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramo_reserva
     */
    select?: tramo_reservaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramo_reserva
     */
    omit?: tramo_reservaOmit<ExtArgs> | null
    /**
     * The filter to search for the tramo_reserva to update in case it exists.
     */
    where: tramo_reservaWhereUniqueInput
    /**
     * In case the tramo_reserva found by the `where` argument doesn't exist, create a new tramo_reserva with this data.
     */
    create: XOR<tramo_reservaCreateInput, tramo_reservaUncheckedCreateInput>
    /**
     * In case the tramo_reserva was found with the provided `where` argument, update it with this data.
     */
    update: XOR<tramo_reservaUpdateInput, tramo_reservaUncheckedUpdateInput>
  }

  /**
   * tramo_reserva delete
   */
  export type tramo_reservaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramo_reserva
     */
    select?: tramo_reservaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramo_reserva
     */
    omit?: tramo_reservaOmit<ExtArgs> | null
    /**
     * Filter which tramo_reserva to delete.
     */
    where: tramo_reservaWhereUniqueInput
  }

  /**
   * tramo_reserva deleteMany
   */
  export type tramo_reservaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which tramo_reservas to delete
     */
    where?: tramo_reservaWhereInput
    /**
     * Limit how many tramo_reservas to delete.
     */
    limit?: number
  }

  /**
   * tramo_reserva without action
   */
  export type tramo_reservaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tramo_reserva
     */
    select?: tramo_reservaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tramo_reserva
     */
    omit?: tramo_reservaOmit<ExtArgs> | null
  }


  /**
   * Model trenes
   */

  export type AggregateTrenes = {
    _count: TrenesCountAggregateOutputType | null
    _avg: TrenesAvgAggregateOutputType | null
    _sum: TrenesSumAggregateOutputType | null
    _min: TrenesMinAggregateOutputType | null
    _max: TrenesMaxAggregateOutputType | null
  }

  export type TrenesAvgAggregateOutputType = {
    idTren: number | null
    VelocidadKmh: number | null
  }

  export type TrenesSumAggregateOutputType = {
    idTren: number | null
    VelocidadKmh: number | null
  }

  export type TrenesMinAggregateOutputType = {
    idTren: number | null
    Nombre: string | null
    VelocidadKmh: number | null
    Estado: string | null
    Avanzando: boolean | null
  }

  export type TrenesMaxAggregateOutputType = {
    idTren: number | null
    Nombre: string | null
    VelocidadKmh: number | null
    Estado: string | null
    Avanzando: boolean | null
  }

  export type TrenesCountAggregateOutputType = {
    idTren: number
    Nombre: number
    VelocidadKmh: number
    Estado: number
    Avanzando: number
    _all: number
  }


  export type TrenesAvgAggregateInputType = {
    idTren?: true
    VelocidadKmh?: true
  }

  export type TrenesSumAggregateInputType = {
    idTren?: true
    VelocidadKmh?: true
  }

  export type TrenesMinAggregateInputType = {
    idTren?: true
    Nombre?: true
    VelocidadKmh?: true
    Estado?: true
    Avanzando?: true
  }

  export type TrenesMaxAggregateInputType = {
    idTren?: true
    Nombre?: true
    VelocidadKmh?: true
    Estado?: true
    Avanzando?: true
  }

  export type TrenesCountAggregateInputType = {
    idTren?: true
    Nombre?: true
    VelocidadKmh?: true
    Estado?: true
    Avanzando?: true
    _all?: true
  }

  export type TrenesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which trenes to aggregate.
     */
    where?: trenesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of trenes to fetch.
     */
    orderBy?: trenesOrderByWithRelationInput | trenesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: trenesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` trenes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` trenes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned trenes
    **/
    _count?: true | TrenesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TrenesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TrenesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TrenesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TrenesMaxAggregateInputType
  }

  export type GetTrenesAggregateType<T extends TrenesAggregateArgs> = {
        [P in keyof T & keyof AggregateTrenes]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTrenes[P]>
      : GetScalarType<T[P], AggregateTrenes[P]>
  }




  export type trenesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: trenesWhereInput
    orderBy?: trenesOrderByWithAggregationInput | trenesOrderByWithAggregationInput[]
    by: TrenesScalarFieldEnum[] | TrenesScalarFieldEnum
    having?: trenesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TrenesCountAggregateInputType | true
    _avg?: TrenesAvgAggregateInputType
    _sum?: TrenesSumAggregateInputType
    _min?: TrenesMinAggregateInputType
    _max?: TrenesMaxAggregateInputType
  }

  export type TrenesGroupByOutputType = {
    idTren: number
    Nombre: string
    VelocidadKmh: number
    Estado: string
    Avanzando: boolean
    _count: TrenesCountAggregateOutputType | null
    _avg: TrenesAvgAggregateOutputType | null
    _sum: TrenesSumAggregateOutputType | null
    _min: TrenesMinAggregateOutputType | null
    _max: TrenesMaxAggregateOutputType | null
  }

  type GetTrenesGroupByPayload<T extends trenesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TrenesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TrenesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TrenesGroupByOutputType[P]>
            : GetScalarType<T[P], TrenesGroupByOutputType[P]>
        }
      >
    >


  export type trenesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idTren?: boolean
    Nombre?: boolean
    VelocidadKmh?: boolean
    Estado?: boolean
    Avanzando?: boolean
    posiciontren?: boolean | trenes$posiciontrenArgs<ExtArgs>
    posiciontren_actual?: boolean | trenes$posiciontren_actualArgs<ExtArgs>
    trenruta?: boolean | trenes$trenrutaArgs<ExtArgs>
    _count?: boolean | TrenesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["trenes"]>



  export type trenesSelectScalar = {
    idTren?: boolean
    Nombre?: boolean
    VelocidadKmh?: boolean
    Estado?: boolean
    Avanzando?: boolean
  }

  export type trenesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"idTren" | "Nombre" | "VelocidadKmh" | "Estado" | "Avanzando", ExtArgs["result"]["trenes"]>
  export type trenesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    posiciontren?: boolean | trenes$posiciontrenArgs<ExtArgs>
    posiciontren_actual?: boolean | trenes$posiciontren_actualArgs<ExtArgs>
    trenruta?: boolean | trenes$trenrutaArgs<ExtArgs>
    _count?: boolean | TrenesCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $trenesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "trenes"
    objects: {
      posiciontren: Prisma.$posiciontrenPayload<ExtArgs>[]
      posiciontren_actual: Prisma.$posiciontren_actualPayload<ExtArgs> | null
      trenruta: Prisma.$trenrutaPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      idTren: number
      Nombre: string
      VelocidadKmh: number
      Estado: string
      /**
       * * Campo legado en algunas bases; mantener alineado con MySQL para no perder datos en migrate.
       */
      Avanzando: boolean
    }, ExtArgs["result"]["trenes"]>
    composites: {}
  }

  type trenesGetPayload<S extends boolean | null | undefined | trenesDefaultArgs> = $Result.GetResult<Prisma.$trenesPayload, S>

  type trenesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<trenesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TrenesCountAggregateInputType | true
    }

  export interface trenesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['trenes'], meta: { name: 'trenes' } }
    /**
     * Find zero or one Trenes that matches the filter.
     * @param {trenesFindUniqueArgs} args - Arguments to find a Trenes
     * @example
     * // Get one Trenes
     * const trenes = await prisma.trenes.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends trenesFindUniqueArgs>(args: SelectSubset<T, trenesFindUniqueArgs<ExtArgs>>): Prisma__trenesClient<$Result.GetResult<Prisma.$trenesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Trenes that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {trenesFindUniqueOrThrowArgs} args - Arguments to find a Trenes
     * @example
     * // Get one Trenes
     * const trenes = await prisma.trenes.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends trenesFindUniqueOrThrowArgs>(args: SelectSubset<T, trenesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__trenesClient<$Result.GetResult<Prisma.$trenesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Trenes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trenesFindFirstArgs} args - Arguments to find a Trenes
     * @example
     * // Get one Trenes
     * const trenes = await prisma.trenes.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends trenesFindFirstArgs>(args?: SelectSubset<T, trenesFindFirstArgs<ExtArgs>>): Prisma__trenesClient<$Result.GetResult<Prisma.$trenesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Trenes that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trenesFindFirstOrThrowArgs} args - Arguments to find a Trenes
     * @example
     * // Get one Trenes
     * const trenes = await prisma.trenes.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends trenesFindFirstOrThrowArgs>(args?: SelectSubset<T, trenesFindFirstOrThrowArgs<ExtArgs>>): Prisma__trenesClient<$Result.GetResult<Prisma.$trenesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Trenes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trenesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Trenes
     * const trenes = await prisma.trenes.findMany()
     * 
     * // Get first 10 Trenes
     * const trenes = await prisma.trenes.findMany({ take: 10 })
     * 
     * // Only select the `idTren`
     * const trenesWithIdTrenOnly = await prisma.trenes.findMany({ select: { idTren: true } })
     * 
     */
    findMany<T extends trenesFindManyArgs>(args?: SelectSubset<T, trenesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$trenesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Trenes.
     * @param {trenesCreateArgs} args - Arguments to create a Trenes.
     * @example
     * // Create one Trenes
     * const Trenes = await prisma.trenes.create({
     *   data: {
     *     // ... data to create a Trenes
     *   }
     * })
     * 
     */
    create<T extends trenesCreateArgs>(args: SelectSubset<T, trenesCreateArgs<ExtArgs>>): Prisma__trenesClient<$Result.GetResult<Prisma.$trenesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Trenes.
     * @param {trenesCreateManyArgs} args - Arguments to create many Trenes.
     * @example
     * // Create many Trenes
     * const trenes = await prisma.trenes.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends trenesCreateManyArgs>(args?: SelectSubset<T, trenesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Trenes.
     * @param {trenesDeleteArgs} args - Arguments to delete one Trenes.
     * @example
     * // Delete one Trenes
     * const Trenes = await prisma.trenes.delete({
     *   where: {
     *     // ... filter to delete one Trenes
     *   }
     * })
     * 
     */
    delete<T extends trenesDeleteArgs>(args: SelectSubset<T, trenesDeleteArgs<ExtArgs>>): Prisma__trenesClient<$Result.GetResult<Prisma.$trenesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Trenes.
     * @param {trenesUpdateArgs} args - Arguments to update one Trenes.
     * @example
     * // Update one Trenes
     * const trenes = await prisma.trenes.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends trenesUpdateArgs>(args: SelectSubset<T, trenesUpdateArgs<ExtArgs>>): Prisma__trenesClient<$Result.GetResult<Prisma.$trenesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Trenes.
     * @param {trenesDeleteManyArgs} args - Arguments to filter Trenes to delete.
     * @example
     * // Delete a few Trenes
     * const { count } = await prisma.trenes.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends trenesDeleteManyArgs>(args?: SelectSubset<T, trenesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Trenes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trenesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Trenes
     * const trenes = await prisma.trenes.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends trenesUpdateManyArgs>(args: SelectSubset<T, trenesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Trenes.
     * @param {trenesUpsertArgs} args - Arguments to update or create a Trenes.
     * @example
     * // Update or create a Trenes
     * const trenes = await prisma.trenes.upsert({
     *   create: {
     *     // ... data to create a Trenes
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Trenes we want to update
     *   }
     * })
     */
    upsert<T extends trenesUpsertArgs>(args: SelectSubset<T, trenesUpsertArgs<ExtArgs>>): Prisma__trenesClient<$Result.GetResult<Prisma.$trenesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Trenes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trenesCountArgs} args - Arguments to filter Trenes to count.
     * @example
     * // Count the number of Trenes
     * const count = await prisma.trenes.count({
     *   where: {
     *     // ... the filter for the Trenes we want to count
     *   }
     * })
    **/
    count<T extends trenesCountArgs>(
      args?: Subset<T, trenesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TrenesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Trenes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TrenesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TrenesAggregateArgs>(args: Subset<T, TrenesAggregateArgs>): Prisma.PrismaPromise<GetTrenesAggregateType<T>>

    /**
     * Group by Trenes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trenesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends trenesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: trenesGroupByArgs['orderBy'] }
        : { orderBy?: trenesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, trenesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTrenesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the trenes model
   */
  readonly fields: trenesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for trenes.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__trenesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    posiciontren<T extends trenes$posiciontrenArgs<ExtArgs> = {}>(args?: Subset<T, trenes$posiciontrenArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$posiciontrenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    posiciontren_actual<T extends trenes$posiciontren_actualArgs<ExtArgs> = {}>(args?: Subset<T, trenes$posiciontren_actualArgs<ExtArgs>>): Prisma__posiciontren_actualClient<$Result.GetResult<Prisma.$posiciontren_actualPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    trenruta<T extends trenes$trenrutaArgs<ExtArgs> = {}>(args?: Subset<T, trenes$trenrutaArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$trenrutaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the trenes model
   */
  interface trenesFieldRefs {
    readonly idTren: FieldRef<"trenes", 'Int'>
    readonly Nombre: FieldRef<"trenes", 'String'>
    readonly VelocidadKmh: FieldRef<"trenes", 'Int'>
    readonly Estado: FieldRef<"trenes", 'String'>
    readonly Avanzando: FieldRef<"trenes", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * trenes findUnique
   */
  export type trenesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenes
     */
    select?: trenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenes
     */
    omit?: trenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenesInclude<ExtArgs> | null
    /**
     * Filter, which trenes to fetch.
     */
    where: trenesWhereUniqueInput
  }

  /**
   * trenes findUniqueOrThrow
   */
  export type trenesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenes
     */
    select?: trenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenes
     */
    omit?: trenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenesInclude<ExtArgs> | null
    /**
     * Filter, which trenes to fetch.
     */
    where: trenesWhereUniqueInput
  }

  /**
   * trenes findFirst
   */
  export type trenesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenes
     */
    select?: trenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenes
     */
    omit?: trenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenesInclude<ExtArgs> | null
    /**
     * Filter, which trenes to fetch.
     */
    where?: trenesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of trenes to fetch.
     */
    orderBy?: trenesOrderByWithRelationInput | trenesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for trenes.
     */
    cursor?: trenesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` trenes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` trenes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of trenes.
     */
    distinct?: TrenesScalarFieldEnum | TrenesScalarFieldEnum[]
  }

  /**
   * trenes findFirstOrThrow
   */
  export type trenesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenes
     */
    select?: trenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenes
     */
    omit?: trenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenesInclude<ExtArgs> | null
    /**
     * Filter, which trenes to fetch.
     */
    where?: trenesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of trenes to fetch.
     */
    orderBy?: trenesOrderByWithRelationInput | trenesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for trenes.
     */
    cursor?: trenesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` trenes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` trenes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of trenes.
     */
    distinct?: TrenesScalarFieldEnum | TrenesScalarFieldEnum[]
  }

  /**
   * trenes findMany
   */
  export type trenesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenes
     */
    select?: trenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenes
     */
    omit?: trenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenesInclude<ExtArgs> | null
    /**
     * Filter, which trenes to fetch.
     */
    where?: trenesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of trenes to fetch.
     */
    orderBy?: trenesOrderByWithRelationInput | trenesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing trenes.
     */
    cursor?: trenesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` trenes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` trenes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of trenes.
     */
    distinct?: TrenesScalarFieldEnum | TrenesScalarFieldEnum[]
  }

  /**
   * trenes create
   */
  export type trenesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenes
     */
    select?: trenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenes
     */
    omit?: trenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenesInclude<ExtArgs> | null
    /**
     * The data needed to create a trenes.
     */
    data: XOR<trenesCreateInput, trenesUncheckedCreateInput>
  }

  /**
   * trenes createMany
   */
  export type trenesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many trenes.
     */
    data: trenesCreateManyInput | trenesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * trenes update
   */
  export type trenesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenes
     */
    select?: trenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenes
     */
    omit?: trenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenesInclude<ExtArgs> | null
    /**
     * The data needed to update a trenes.
     */
    data: XOR<trenesUpdateInput, trenesUncheckedUpdateInput>
    /**
     * Choose, which trenes to update.
     */
    where: trenesWhereUniqueInput
  }

  /**
   * trenes updateMany
   */
  export type trenesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update trenes.
     */
    data: XOR<trenesUpdateManyMutationInput, trenesUncheckedUpdateManyInput>
    /**
     * Filter which trenes to update
     */
    where?: trenesWhereInput
    /**
     * Limit how many trenes to update.
     */
    limit?: number
  }

  /**
   * trenes upsert
   */
  export type trenesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenes
     */
    select?: trenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenes
     */
    omit?: trenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenesInclude<ExtArgs> | null
    /**
     * The filter to search for the trenes to update in case it exists.
     */
    where: trenesWhereUniqueInput
    /**
     * In case the trenes found by the `where` argument doesn't exist, create a new trenes with this data.
     */
    create: XOR<trenesCreateInput, trenesUncheckedCreateInput>
    /**
     * In case the trenes was found with the provided `where` argument, update it with this data.
     */
    update: XOR<trenesUpdateInput, trenesUncheckedUpdateInput>
  }

  /**
   * trenes delete
   */
  export type trenesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenes
     */
    select?: trenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenes
     */
    omit?: trenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenesInclude<ExtArgs> | null
    /**
     * Filter which trenes to delete.
     */
    where: trenesWhereUniqueInput
  }

  /**
   * trenes deleteMany
   */
  export type trenesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which trenes to delete
     */
    where?: trenesWhereInput
    /**
     * Limit how many trenes to delete.
     */
    limit?: number
  }

  /**
   * trenes.posiciontren
   */
  export type trenes$posiciontrenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren
     */
    select?: posiciontrenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren
     */
    omit?: posiciontrenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontrenInclude<ExtArgs> | null
    where?: posiciontrenWhereInput
    orderBy?: posiciontrenOrderByWithRelationInput | posiciontrenOrderByWithRelationInput[]
    cursor?: posiciontrenWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PosiciontrenScalarFieldEnum | PosiciontrenScalarFieldEnum[]
  }

  /**
   * trenes.posiciontren_actual
   */
  export type trenes$posiciontren_actualArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the posiciontren_actual
     */
    select?: posiciontren_actualSelect<ExtArgs> | null
    /**
     * Omit specific fields from the posiciontren_actual
     */
    omit?: posiciontren_actualOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: posiciontren_actualInclude<ExtArgs> | null
    where?: posiciontren_actualWhereInput
  }

  /**
   * trenes.trenruta
   */
  export type trenes$trenrutaArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenruta
     */
    select?: trenrutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenruta
     */
    omit?: trenrutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenrutaInclude<ExtArgs> | null
    where?: trenrutaWhereInput
    orderBy?: trenrutaOrderByWithRelationInput | trenrutaOrderByWithRelationInput[]
    cursor?: trenrutaWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TrenrutaScalarFieldEnum | TrenrutaScalarFieldEnum[]
  }

  /**
   * trenes without action
   */
  export type trenesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenes
     */
    select?: trenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenes
     */
    omit?: trenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenesInclude<ExtArgs> | null
  }


  /**
   * Model trenruta
   */

  export type AggregateTrenruta = {
    _count: TrenrutaCountAggregateOutputType | null
    _avg: TrenrutaAvgAggregateOutputType | null
    _sum: TrenrutaSumAggregateOutputType | null
    _min: TrenrutaMinAggregateOutputType | null
    _max: TrenrutaMaxAggregateOutputType | null
  }

  export type TrenrutaAvgAggregateOutputType = {
    idTrenRuta: number | null
    idTren: number | null
    idRuta: number | null
    destinoPersonalizadoId: number | null
  }

  export type TrenrutaSumAggregateOutputType = {
    idTrenRuta: number | null
    idTren: number | null
    idRuta: number | null
    destinoPersonalizadoId: number | null
  }

  export type TrenrutaMinAggregateOutputType = {
    idTrenRuta: number | null
    idTren: number | null
    idRuta: number | null
    fechainicio: Date | null
    fechafin: Date | null
    sentidoInverso: boolean | null
    destinoPersonalizadoId: number | null
  }

  export type TrenrutaMaxAggregateOutputType = {
    idTrenRuta: number | null
    idTren: number | null
    idRuta: number | null
    fechainicio: Date | null
    fechafin: Date | null
    sentidoInverso: boolean | null
    destinoPersonalizadoId: number | null
  }

  export type TrenrutaCountAggregateOutputType = {
    idTrenRuta: number
    idTren: number
    idRuta: number
    fechainicio: number
    fechafin: number
    sentidoInverso: number
    destinoPersonalizadoId: number
    _all: number
  }


  export type TrenrutaAvgAggregateInputType = {
    idTrenRuta?: true
    idTren?: true
    idRuta?: true
    destinoPersonalizadoId?: true
  }

  export type TrenrutaSumAggregateInputType = {
    idTrenRuta?: true
    idTren?: true
    idRuta?: true
    destinoPersonalizadoId?: true
  }

  export type TrenrutaMinAggregateInputType = {
    idTrenRuta?: true
    idTren?: true
    idRuta?: true
    fechainicio?: true
    fechafin?: true
    sentidoInverso?: true
    destinoPersonalizadoId?: true
  }

  export type TrenrutaMaxAggregateInputType = {
    idTrenRuta?: true
    idTren?: true
    idRuta?: true
    fechainicio?: true
    fechafin?: true
    sentidoInverso?: true
    destinoPersonalizadoId?: true
  }

  export type TrenrutaCountAggregateInputType = {
    idTrenRuta?: true
    idTren?: true
    idRuta?: true
    fechainicio?: true
    fechafin?: true
    sentidoInverso?: true
    destinoPersonalizadoId?: true
    _all?: true
  }

  export type TrenrutaAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which trenruta to aggregate.
     */
    where?: trenrutaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of trenrutas to fetch.
     */
    orderBy?: trenrutaOrderByWithRelationInput | trenrutaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: trenrutaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` trenrutas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` trenrutas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned trenrutas
    **/
    _count?: true | TrenrutaCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TrenrutaAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TrenrutaSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TrenrutaMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TrenrutaMaxAggregateInputType
  }

  export type GetTrenrutaAggregateType<T extends TrenrutaAggregateArgs> = {
        [P in keyof T & keyof AggregateTrenruta]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTrenruta[P]>
      : GetScalarType<T[P], AggregateTrenruta[P]>
  }




  export type trenrutaGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: trenrutaWhereInput
    orderBy?: trenrutaOrderByWithAggregationInput | trenrutaOrderByWithAggregationInput[]
    by: TrenrutaScalarFieldEnum[] | TrenrutaScalarFieldEnum
    having?: trenrutaScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TrenrutaCountAggregateInputType | true
    _avg?: TrenrutaAvgAggregateInputType
    _sum?: TrenrutaSumAggregateInputType
    _min?: TrenrutaMinAggregateInputType
    _max?: TrenrutaMaxAggregateInputType
  }

  export type TrenrutaGroupByOutputType = {
    idTrenRuta: number
    idTren: number
    idRuta: number | null
    fechainicio: Date
    fechafin: Date | null
    sentidoInverso: boolean
    destinoPersonalizadoId: number | null
    _count: TrenrutaCountAggregateOutputType | null
    _avg: TrenrutaAvgAggregateOutputType | null
    _sum: TrenrutaSumAggregateOutputType | null
    _min: TrenrutaMinAggregateOutputType | null
    _max: TrenrutaMaxAggregateOutputType | null
  }

  type GetTrenrutaGroupByPayload<T extends trenrutaGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TrenrutaGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TrenrutaGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TrenrutaGroupByOutputType[P]>
            : GetScalarType<T[P], TrenrutaGroupByOutputType[P]>
        }
      >
    >


  export type trenrutaSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idTrenRuta?: boolean
    idTren?: boolean
    idRuta?: boolean
    fechainicio?: boolean
    fechafin?: boolean
    sentidoInverso?: boolean
    destinoPersonalizadoId?: boolean
    rutas?: boolean | trenruta$rutasArgs<ExtArgs>
    trenes?: boolean | trenesDefaultArgs<ExtArgs>
    destinoPersonalizado?: boolean | trenruta$destinoPersonalizadoArgs<ExtArgs>
  }, ExtArgs["result"]["trenruta"]>



  export type trenrutaSelectScalar = {
    idTrenRuta?: boolean
    idTren?: boolean
    idRuta?: boolean
    fechainicio?: boolean
    fechafin?: boolean
    sentidoInverso?: boolean
    destinoPersonalizadoId?: boolean
  }

  export type trenrutaOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"idTrenRuta" | "idTren" | "idRuta" | "fechainicio" | "fechafin" | "sentidoInverso" | "destinoPersonalizadoId", ExtArgs["result"]["trenruta"]>
  export type trenrutaInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rutas?: boolean | trenruta$rutasArgs<ExtArgs>
    trenes?: boolean | trenesDefaultArgs<ExtArgs>
    destinoPersonalizado?: boolean | trenruta$destinoPersonalizadoArgs<ExtArgs>
  }

  export type $trenrutaPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "trenruta"
    objects: {
      rutas: Prisma.$rutasPayload<ExtArgs> | null
      trenes: Prisma.$trenesPayload<ExtArgs>
      destinoPersonalizado: Prisma.$estacionesPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      idTrenRuta: number
      idTren: number
      /**
       * * Opcional: despacho solo hacia una estación (ej. Montevideo) puede no asociar recorrido.
       */
      idRuta: number | null
      fechainicio: Date
      fechafin: Date | null
      /**
       * * Si true: el viaje va hacia la 1.ª estación del recorrido (ej. vuelta a Montevideo).
       */
      sentidoInverso: boolean
      /**
       * * Si se setea: el simulador usa esta estación como destino (ej. Montevideo) sin invertir el orden del recorrido.
       */
      destinoPersonalizadoId: number | null
    }, ExtArgs["result"]["trenruta"]>
    composites: {}
  }

  type trenrutaGetPayload<S extends boolean | null | undefined | trenrutaDefaultArgs> = $Result.GetResult<Prisma.$trenrutaPayload, S>

  type trenrutaCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<trenrutaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TrenrutaCountAggregateInputType | true
    }

  export interface trenrutaDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['trenruta'], meta: { name: 'trenruta' } }
    /**
     * Find zero or one Trenruta that matches the filter.
     * @param {trenrutaFindUniqueArgs} args - Arguments to find a Trenruta
     * @example
     * // Get one Trenruta
     * const trenruta = await prisma.trenruta.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends trenrutaFindUniqueArgs>(args: SelectSubset<T, trenrutaFindUniqueArgs<ExtArgs>>): Prisma__trenrutaClient<$Result.GetResult<Prisma.$trenrutaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Trenruta that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {trenrutaFindUniqueOrThrowArgs} args - Arguments to find a Trenruta
     * @example
     * // Get one Trenruta
     * const trenruta = await prisma.trenruta.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends trenrutaFindUniqueOrThrowArgs>(args: SelectSubset<T, trenrutaFindUniqueOrThrowArgs<ExtArgs>>): Prisma__trenrutaClient<$Result.GetResult<Prisma.$trenrutaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Trenruta that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trenrutaFindFirstArgs} args - Arguments to find a Trenruta
     * @example
     * // Get one Trenruta
     * const trenruta = await prisma.trenruta.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends trenrutaFindFirstArgs>(args?: SelectSubset<T, trenrutaFindFirstArgs<ExtArgs>>): Prisma__trenrutaClient<$Result.GetResult<Prisma.$trenrutaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Trenruta that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trenrutaFindFirstOrThrowArgs} args - Arguments to find a Trenruta
     * @example
     * // Get one Trenruta
     * const trenruta = await prisma.trenruta.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends trenrutaFindFirstOrThrowArgs>(args?: SelectSubset<T, trenrutaFindFirstOrThrowArgs<ExtArgs>>): Prisma__trenrutaClient<$Result.GetResult<Prisma.$trenrutaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Trenrutas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trenrutaFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Trenrutas
     * const trenrutas = await prisma.trenruta.findMany()
     * 
     * // Get first 10 Trenrutas
     * const trenrutas = await prisma.trenruta.findMany({ take: 10 })
     * 
     * // Only select the `idTrenRuta`
     * const trenrutaWithIdTrenRutaOnly = await prisma.trenruta.findMany({ select: { idTrenRuta: true } })
     * 
     */
    findMany<T extends trenrutaFindManyArgs>(args?: SelectSubset<T, trenrutaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$trenrutaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Trenruta.
     * @param {trenrutaCreateArgs} args - Arguments to create a Trenruta.
     * @example
     * // Create one Trenruta
     * const Trenruta = await prisma.trenruta.create({
     *   data: {
     *     // ... data to create a Trenruta
     *   }
     * })
     * 
     */
    create<T extends trenrutaCreateArgs>(args: SelectSubset<T, trenrutaCreateArgs<ExtArgs>>): Prisma__trenrutaClient<$Result.GetResult<Prisma.$trenrutaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Trenrutas.
     * @param {trenrutaCreateManyArgs} args - Arguments to create many Trenrutas.
     * @example
     * // Create many Trenrutas
     * const trenruta = await prisma.trenruta.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends trenrutaCreateManyArgs>(args?: SelectSubset<T, trenrutaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Trenruta.
     * @param {trenrutaDeleteArgs} args - Arguments to delete one Trenruta.
     * @example
     * // Delete one Trenruta
     * const Trenruta = await prisma.trenruta.delete({
     *   where: {
     *     // ... filter to delete one Trenruta
     *   }
     * })
     * 
     */
    delete<T extends trenrutaDeleteArgs>(args: SelectSubset<T, trenrutaDeleteArgs<ExtArgs>>): Prisma__trenrutaClient<$Result.GetResult<Prisma.$trenrutaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Trenruta.
     * @param {trenrutaUpdateArgs} args - Arguments to update one Trenruta.
     * @example
     * // Update one Trenruta
     * const trenruta = await prisma.trenruta.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends trenrutaUpdateArgs>(args: SelectSubset<T, trenrutaUpdateArgs<ExtArgs>>): Prisma__trenrutaClient<$Result.GetResult<Prisma.$trenrutaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Trenrutas.
     * @param {trenrutaDeleteManyArgs} args - Arguments to filter Trenrutas to delete.
     * @example
     * // Delete a few Trenrutas
     * const { count } = await prisma.trenruta.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends trenrutaDeleteManyArgs>(args?: SelectSubset<T, trenrutaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Trenrutas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trenrutaUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Trenrutas
     * const trenruta = await prisma.trenruta.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends trenrutaUpdateManyArgs>(args: SelectSubset<T, trenrutaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Trenruta.
     * @param {trenrutaUpsertArgs} args - Arguments to update or create a Trenruta.
     * @example
     * // Update or create a Trenruta
     * const trenruta = await prisma.trenruta.upsert({
     *   create: {
     *     // ... data to create a Trenruta
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Trenruta we want to update
     *   }
     * })
     */
    upsert<T extends trenrutaUpsertArgs>(args: SelectSubset<T, trenrutaUpsertArgs<ExtArgs>>): Prisma__trenrutaClient<$Result.GetResult<Prisma.$trenrutaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Trenrutas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trenrutaCountArgs} args - Arguments to filter Trenrutas to count.
     * @example
     * // Count the number of Trenrutas
     * const count = await prisma.trenruta.count({
     *   where: {
     *     // ... the filter for the Trenrutas we want to count
     *   }
     * })
    **/
    count<T extends trenrutaCountArgs>(
      args?: Subset<T, trenrutaCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TrenrutaCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Trenruta.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TrenrutaAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TrenrutaAggregateArgs>(args: Subset<T, TrenrutaAggregateArgs>): Prisma.PrismaPromise<GetTrenrutaAggregateType<T>>

    /**
     * Group by Trenruta.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trenrutaGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends trenrutaGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: trenrutaGroupByArgs['orderBy'] }
        : { orderBy?: trenrutaGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, trenrutaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTrenrutaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the trenruta model
   */
  readonly fields: trenrutaFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for trenruta.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__trenrutaClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    rutas<T extends trenruta$rutasArgs<ExtArgs> = {}>(args?: Subset<T, trenruta$rutasArgs<ExtArgs>>): Prisma__rutasClient<$Result.GetResult<Prisma.$rutasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    trenes<T extends trenesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, trenesDefaultArgs<ExtArgs>>): Prisma__trenesClient<$Result.GetResult<Prisma.$trenesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    destinoPersonalizado<T extends trenruta$destinoPersonalizadoArgs<ExtArgs> = {}>(args?: Subset<T, trenruta$destinoPersonalizadoArgs<ExtArgs>>): Prisma__estacionesClient<$Result.GetResult<Prisma.$estacionesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the trenruta model
   */
  interface trenrutaFieldRefs {
    readonly idTrenRuta: FieldRef<"trenruta", 'Int'>
    readonly idTren: FieldRef<"trenruta", 'Int'>
    readonly idRuta: FieldRef<"trenruta", 'Int'>
    readonly fechainicio: FieldRef<"trenruta", 'DateTime'>
    readonly fechafin: FieldRef<"trenruta", 'DateTime'>
    readonly sentidoInverso: FieldRef<"trenruta", 'Boolean'>
    readonly destinoPersonalizadoId: FieldRef<"trenruta", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * trenruta findUnique
   */
  export type trenrutaFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenruta
     */
    select?: trenrutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenruta
     */
    omit?: trenrutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenrutaInclude<ExtArgs> | null
    /**
     * Filter, which trenruta to fetch.
     */
    where: trenrutaWhereUniqueInput
  }

  /**
   * trenruta findUniqueOrThrow
   */
  export type trenrutaFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenruta
     */
    select?: trenrutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenruta
     */
    omit?: trenrutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenrutaInclude<ExtArgs> | null
    /**
     * Filter, which trenruta to fetch.
     */
    where: trenrutaWhereUniqueInput
  }

  /**
   * trenruta findFirst
   */
  export type trenrutaFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenruta
     */
    select?: trenrutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenruta
     */
    omit?: trenrutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenrutaInclude<ExtArgs> | null
    /**
     * Filter, which trenruta to fetch.
     */
    where?: trenrutaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of trenrutas to fetch.
     */
    orderBy?: trenrutaOrderByWithRelationInput | trenrutaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for trenrutas.
     */
    cursor?: trenrutaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` trenrutas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` trenrutas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of trenrutas.
     */
    distinct?: TrenrutaScalarFieldEnum | TrenrutaScalarFieldEnum[]
  }

  /**
   * trenruta findFirstOrThrow
   */
  export type trenrutaFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenruta
     */
    select?: trenrutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenruta
     */
    omit?: trenrutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenrutaInclude<ExtArgs> | null
    /**
     * Filter, which trenruta to fetch.
     */
    where?: trenrutaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of trenrutas to fetch.
     */
    orderBy?: trenrutaOrderByWithRelationInput | trenrutaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for trenrutas.
     */
    cursor?: trenrutaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` trenrutas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` trenrutas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of trenrutas.
     */
    distinct?: TrenrutaScalarFieldEnum | TrenrutaScalarFieldEnum[]
  }

  /**
   * trenruta findMany
   */
  export type trenrutaFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenruta
     */
    select?: trenrutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenruta
     */
    omit?: trenrutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenrutaInclude<ExtArgs> | null
    /**
     * Filter, which trenrutas to fetch.
     */
    where?: trenrutaWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of trenrutas to fetch.
     */
    orderBy?: trenrutaOrderByWithRelationInput | trenrutaOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing trenrutas.
     */
    cursor?: trenrutaWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` trenrutas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` trenrutas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of trenrutas.
     */
    distinct?: TrenrutaScalarFieldEnum | TrenrutaScalarFieldEnum[]
  }

  /**
   * trenruta create
   */
  export type trenrutaCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenruta
     */
    select?: trenrutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenruta
     */
    omit?: trenrutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenrutaInclude<ExtArgs> | null
    /**
     * The data needed to create a trenruta.
     */
    data: XOR<trenrutaCreateInput, trenrutaUncheckedCreateInput>
  }

  /**
   * trenruta createMany
   */
  export type trenrutaCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many trenrutas.
     */
    data: trenrutaCreateManyInput | trenrutaCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * trenruta update
   */
  export type trenrutaUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenruta
     */
    select?: trenrutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenruta
     */
    omit?: trenrutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenrutaInclude<ExtArgs> | null
    /**
     * The data needed to update a trenruta.
     */
    data: XOR<trenrutaUpdateInput, trenrutaUncheckedUpdateInput>
    /**
     * Choose, which trenruta to update.
     */
    where: trenrutaWhereUniqueInput
  }

  /**
   * trenruta updateMany
   */
  export type trenrutaUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update trenrutas.
     */
    data: XOR<trenrutaUpdateManyMutationInput, trenrutaUncheckedUpdateManyInput>
    /**
     * Filter which trenrutas to update
     */
    where?: trenrutaWhereInput
    /**
     * Limit how many trenrutas to update.
     */
    limit?: number
  }

  /**
   * trenruta upsert
   */
  export type trenrutaUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenruta
     */
    select?: trenrutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenruta
     */
    omit?: trenrutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenrutaInclude<ExtArgs> | null
    /**
     * The filter to search for the trenruta to update in case it exists.
     */
    where: trenrutaWhereUniqueInput
    /**
     * In case the trenruta found by the `where` argument doesn't exist, create a new trenruta with this data.
     */
    create: XOR<trenrutaCreateInput, trenrutaUncheckedCreateInput>
    /**
     * In case the trenruta was found with the provided `where` argument, update it with this data.
     */
    update: XOR<trenrutaUpdateInput, trenrutaUncheckedUpdateInput>
  }

  /**
   * trenruta delete
   */
  export type trenrutaDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenruta
     */
    select?: trenrutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenruta
     */
    omit?: trenrutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenrutaInclude<ExtArgs> | null
    /**
     * Filter which trenruta to delete.
     */
    where: trenrutaWhereUniqueInput
  }

  /**
   * trenruta deleteMany
   */
  export type trenrutaDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which trenrutas to delete
     */
    where?: trenrutaWhereInput
    /**
     * Limit how many trenrutas to delete.
     */
    limit?: number
  }

  /**
   * trenruta.rutas
   */
  export type trenruta$rutasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rutas
     */
    select?: rutasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rutas
     */
    omit?: rutasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rutasInclude<ExtArgs> | null
    where?: rutasWhereInput
  }

  /**
   * trenruta.destinoPersonalizado
   */
  export type trenruta$destinoPersonalizadoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the estaciones
     */
    select?: estacionesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the estaciones
     */
    omit?: estacionesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: estacionesInclude<ExtArgs> | null
    where?: estacionesWhereInput
  }

  /**
   * trenruta without action
   */
  export type trenrutaDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trenruta
     */
    select?: trenrutaSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trenruta
     */
    omit?: trenrutaOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: trenrutaInclude<ExtArgs> | null
  }


  /**
   * Model usuarios
   */

  export type AggregateUsuarios = {
    _count: UsuariosCountAggregateOutputType | null
    _avg: UsuariosAvgAggregateOutputType | null
    _sum: UsuariosSumAggregateOutputType | null
    _min: UsuariosMinAggregateOutputType | null
    _max: UsuariosMaxAggregateOutputType | null
  }

  export type UsuariosAvgAggregateOutputType = {
    idUsuarios: number | null
    idRol: number | null
  }

  export type UsuariosSumAggregateOutputType = {
    idUsuarios: number | null
    idRol: number | null
  }

  export type UsuariosMinAggregateOutputType = {
    idUsuarios: number | null
    nombre: string | null
    email: string | null
    passwordHash: string | null
    idRol: number | null
    activo: boolean | null
  }

  export type UsuariosMaxAggregateOutputType = {
    idUsuarios: number | null
    nombre: string | null
    email: string | null
    passwordHash: string | null
    idRol: number | null
    activo: boolean | null
  }

  export type UsuariosCountAggregateOutputType = {
    idUsuarios: number
    nombre: number
    email: number
    passwordHash: number
    idRol: number
    activo: number
    _all: number
  }


  export type UsuariosAvgAggregateInputType = {
    idUsuarios?: true
    idRol?: true
  }

  export type UsuariosSumAggregateInputType = {
    idUsuarios?: true
    idRol?: true
  }

  export type UsuariosMinAggregateInputType = {
    idUsuarios?: true
    nombre?: true
    email?: true
    passwordHash?: true
    idRol?: true
    activo?: true
  }

  export type UsuariosMaxAggregateInputType = {
    idUsuarios?: true
    nombre?: true
    email?: true
    passwordHash?: true
    idRol?: true
    activo?: true
  }

  export type UsuariosCountAggregateInputType = {
    idUsuarios?: true
    nombre?: true
    email?: true
    passwordHash?: true
    idRol?: true
    activo?: true
    _all?: true
  }

  export type UsuariosAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which usuarios to aggregate.
     */
    where?: usuariosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of usuarios to fetch.
     */
    orderBy?: usuariosOrderByWithRelationInput | usuariosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: usuariosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned usuarios
    **/
    _count?: true | UsuariosCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UsuariosAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UsuariosSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UsuariosMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UsuariosMaxAggregateInputType
  }

  export type GetUsuariosAggregateType<T extends UsuariosAggregateArgs> = {
        [P in keyof T & keyof AggregateUsuarios]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUsuarios[P]>
      : GetScalarType<T[P], AggregateUsuarios[P]>
  }




  export type usuariosGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: usuariosWhereInput
    orderBy?: usuariosOrderByWithAggregationInput | usuariosOrderByWithAggregationInput[]
    by: UsuariosScalarFieldEnum[] | UsuariosScalarFieldEnum
    having?: usuariosScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UsuariosCountAggregateInputType | true
    _avg?: UsuariosAvgAggregateInputType
    _sum?: UsuariosSumAggregateInputType
    _min?: UsuariosMinAggregateInputType
    _max?: UsuariosMaxAggregateInputType
  }

  export type UsuariosGroupByOutputType = {
    idUsuarios: number
    nombre: string
    email: string
    passwordHash: string
    idRol: number
    activo: boolean
    _count: UsuariosCountAggregateOutputType | null
    _avg: UsuariosAvgAggregateOutputType | null
    _sum: UsuariosSumAggregateOutputType | null
    _min: UsuariosMinAggregateOutputType | null
    _max: UsuariosMaxAggregateOutputType | null
  }

  type GetUsuariosGroupByPayload<T extends usuariosGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UsuariosGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UsuariosGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UsuariosGroupByOutputType[P]>
            : GetScalarType<T[P], UsuariosGroupByOutputType[P]>
        }
      >
    >


  export type usuariosSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    idUsuarios?: boolean
    nombre?: boolean
    email?: boolean
    passwordHash?: boolean
    idRol?: boolean
    activo?: boolean
    roles?: boolean | rolesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["usuarios"]>



  export type usuariosSelectScalar = {
    idUsuarios?: boolean
    nombre?: boolean
    email?: boolean
    passwordHash?: boolean
    idRol?: boolean
    activo?: boolean
  }

  export type usuariosOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"idUsuarios" | "nombre" | "email" | "passwordHash" | "idRol" | "activo", ExtArgs["result"]["usuarios"]>
  export type usuariosInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    roles?: boolean | rolesDefaultArgs<ExtArgs>
  }

  export type $usuariosPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "usuarios"
    objects: {
      roles: Prisma.$rolesPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      idUsuarios: number
      nombre: string
      email: string
      passwordHash: string
      idRol: number
      activo: boolean
    }, ExtArgs["result"]["usuarios"]>
    composites: {}
  }

  type usuariosGetPayload<S extends boolean | null | undefined | usuariosDefaultArgs> = $Result.GetResult<Prisma.$usuariosPayload, S>

  type usuariosCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<usuariosFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UsuariosCountAggregateInputType | true
    }

  export interface usuariosDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['usuarios'], meta: { name: 'usuarios' } }
    /**
     * Find zero or one Usuarios that matches the filter.
     * @param {usuariosFindUniqueArgs} args - Arguments to find a Usuarios
     * @example
     * // Get one Usuarios
     * const usuarios = await prisma.usuarios.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends usuariosFindUniqueArgs>(args: SelectSubset<T, usuariosFindUniqueArgs<ExtArgs>>): Prisma__usuariosClient<$Result.GetResult<Prisma.$usuariosPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Usuarios that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {usuariosFindUniqueOrThrowArgs} args - Arguments to find a Usuarios
     * @example
     * // Get one Usuarios
     * const usuarios = await prisma.usuarios.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends usuariosFindUniqueOrThrowArgs>(args: SelectSubset<T, usuariosFindUniqueOrThrowArgs<ExtArgs>>): Prisma__usuariosClient<$Result.GetResult<Prisma.$usuariosPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Usuarios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usuariosFindFirstArgs} args - Arguments to find a Usuarios
     * @example
     * // Get one Usuarios
     * const usuarios = await prisma.usuarios.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends usuariosFindFirstArgs>(args?: SelectSubset<T, usuariosFindFirstArgs<ExtArgs>>): Prisma__usuariosClient<$Result.GetResult<Prisma.$usuariosPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Usuarios that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usuariosFindFirstOrThrowArgs} args - Arguments to find a Usuarios
     * @example
     * // Get one Usuarios
     * const usuarios = await prisma.usuarios.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends usuariosFindFirstOrThrowArgs>(args?: SelectSubset<T, usuariosFindFirstOrThrowArgs<ExtArgs>>): Prisma__usuariosClient<$Result.GetResult<Prisma.$usuariosPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Usuarios that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usuariosFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Usuarios
     * const usuarios = await prisma.usuarios.findMany()
     * 
     * // Get first 10 Usuarios
     * const usuarios = await prisma.usuarios.findMany({ take: 10 })
     * 
     * // Only select the `idUsuarios`
     * const usuariosWithIdUsuariosOnly = await prisma.usuarios.findMany({ select: { idUsuarios: true } })
     * 
     */
    findMany<T extends usuariosFindManyArgs>(args?: SelectSubset<T, usuariosFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$usuariosPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Usuarios.
     * @param {usuariosCreateArgs} args - Arguments to create a Usuarios.
     * @example
     * // Create one Usuarios
     * const Usuarios = await prisma.usuarios.create({
     *   data: {
     *     // ... data to create a Usuarios
     *   }
     * })
     * 
     */
    create<T extends usuariosCreateArgs>(args: SelectSubset<T, usuariosCreateArgs<ExtArgs>>): Prisma__usuariosClient<$Result.GetResult<Prisma.$usuariosPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Usuarios.
     * @param {usuariosCreateManyArgs} args - Arguments to create many Usuarios.
     * @example
     * // Create many Usuarios
     * const usuarios = await prisma.usuarios.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends usuariosCreateManyArgs>(args?: SelectSubset<T, usuariosCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Usuarios.
     * @param {usuariosDeleteArgs} args - Arguments to delete one Usuarios.
     * @example
     * // Delete one Usuarios
     * const Usuarios = await prisma.usuarios.delete({
     *   where: {
     *     // ... filter to delete one Usuarios
     *   }
     * })
     * 
     */
    delete<T extends usuariosDeleteArgs>(args: SelectSubset<T, usuariosDeleteArgs<ExtArgs>>): Prisma__usuariosClient<$Result.GetResult<Prisma.$usuariosPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Usuarios.
     * @param {usuariosUpdateArgs} args - Arguments to update one Usuarios.
     * @example
     * // Update one Usuarios
     * const usuarios = await prisma.usuarios.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends usuariosUpdateArgs>(args: SelectSubset<T, usuariosUpdateArgs<ExtArgs>>): Prisma__usuariosClient<$Result.GetResult<Prisma.$usuariosPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Usuarios.
     * @param {usuariosDeleteManyArgs} args - Arguments to filter Usuarios to delete.
     * @example
     * // Delete a few Usuarios
     * const { count } = await prisma.usuarios.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends usuariosDeleteManyArgs>(args?: SelectSubset<T, usuariosDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Usuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usuariosUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Usuarios
     * const usuarios = await prisma.usuarios.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends usuariosUpdateManyArgs>(args: SelectSubset<T, usuariosUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Usuarios.
     * @param {usuariosUpsertArgs} args - Arguments to update or create a Usuarios.
     * @example
     * // Update or create a Usuarios
     * const usuarios = await prisma.usuarios.upsert({
     *   create: {
     *     // ... data to create a Usuarios
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Usuarios we want to update
     *   }
     * })
     */
    upsert<T extends usuariosUpsertArgs>(args: SelectSubset<T, usuariosUpsertArgs<ExtArgs>>): Prisma__usuariosClient<$Result.GetResult<Prisma.$usuariosPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Usuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usuariosCountArgs} args - Arguments to filter Usuarios to count.
     * @example
     * // Count the number of Usuarios
     * const count = await prisma.usuarios.count({
     *   where: {
     *     // ... the filter for the Usuarios we want to count
     *   }
     * })
    **/
    count<T extends usuariosCountArgs>(
      args?: Subset<T, usuariosCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UsuariosCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Usuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsuariosAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UsuariosAggregateArgs>(args: Subset<T, UsuariosAggregateArgs>): Prisma.PrismaPromise<GetUsuariosAggregateType<T>>

    /**
     * Group by Usuarios.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usuariosGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends usuariosGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: usuariosGroupByArgs['orderBy'] }
        : { orderBy?: usuariosGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, usuariosGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsuariosGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the usuarios model
   */
  readonly fields: usuariosFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for usuarios.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__usuariosClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    roles<T extends rolesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, rolesDefaultArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the usuarios model
   */
  interface usuariosFieldRefs {
    readonly idUsuarios: FieldRef<"usuarios", 'Int'>
    readonly nombre: FieldRef<"usuarios", 'String'>
    readonly email: FieldRef<"usuarios", 'String'>
    readonly passwordHash: FieldRef<"usuarios", 'String'>
    readonly idRol: FieldRef<"usuarios", 'Int'>
    readonly activo: FieldRef<"usuarios", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * usuarios findUnique
   */
  export type usuariosFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the usuarios
     */
    select?: usuariosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the usuarios
     */
    omit?: usuariosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usuariosInclude<ExtArgs> | null
    /**
     * Filter, which usuarios to fetch.
     */
    where: usuariosWhereUniqueInput
  }

  /**
   * usuarios findUniqueOrThrow
   */
  export type usuariosFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the usuarios
     */
    select?: usuariosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the usuarios
     */
    omit?: usuariosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usuariosInclude<ExtArgs> | null
    /**
     * Filter, which usuarios to fetch.
     */
    where: usuariosWhereUniqueInput
  }

  /**
   * usuarios findFirst
   */
  export type usuariosFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the usuarios
     */
    select?: usuariosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the usuarios
     */
    omit?: usuariosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usuariosInclude<ExtArgs> | null
    /**
     * Filter, which usuarios to fetch.
     */
    where?: usuariosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of usuarios to fetch.
     */
    orderBy?: usuariosOrderByWithRelationInput | usuariosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for usuarios.
     */
    cursor?: usuariosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of usuarios.
     */
    distinct?: UsuariosScalarFieldEnum | UsuariosScalarFieldEnum[]
  }

  /**
   * usuarios findFirstOrThrow
   */
  export type usuariosFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the usuarios
     */
    select?: usuariosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the usuarios
     */
    omit?: usuariosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usuariosInclude<ExtArgs> | null
    /**
     * Filter, which usuarios to fetch.
     */
    where?: usuariosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of usuarios to fetch.
     */
    orderBy?: usuariosOrderByWithRelationInput | usuariosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for usuarios.
     */
    cursor?: usuariosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of usuarios.
     */
    distinct?: UsuariosScalarFieldEnum | UsuariosScalarFieldEnum[]
  }

  /**
   * usuarios findMany
   */
  export type usuariosFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the usuarios
     */
    select?: usuariosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the usuarios
     */
    omit?: usuariosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usuariosInclude<ExtArgs> | null
    /**
     * Filter, which usuarios to fetch.
     */
    where?: usuariosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of usuarios to fetch.
     */
    orderBy?: usuariosOrderByWithRelationInput | usuariosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing usuarios.
     */
    cursor?: usuariosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` usuarios from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` usuarios.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of usuarios.
     */
    distinct?: UsuariosScalarFieldEnum | UsuariosScalarFieldEnum[]
  }

  /**
   * usuarios create
   */
  export type usuariosCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the usuarios
     */
    select?: usuariosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the usuarios
     */
    omit?: usuariosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usuariosInclude<ExtArgs> | null
    /**
     * The data needed to create a usuarios.
     */
    data: XOR<usuariosCreateInput, usuariosUncheckedCreateInput>
  }

  /**
   * usuarios createMany
   */
  export type usuariosCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many usuarios.
     */
    data: usuariosCreateManyInput | usuariosCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * usuarios update
   */
  export type usuariosUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the usuarios
     */
    select?: usuariosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the usuarios
     */
    omit?: usuariosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usuariosInclude<ExtArgs> | null
    /**
     * The data needed to update a usuarios.
     */
    data: XOR<usuariosUpdateInput, usuariosUncheckedUpdateInput>
    /**
     * Choose, which usuarios to update.
     */
    where: usuariosWhereUniqueInput
  }

  /**
   * usuarios updateMany
   */
  export type usuariosUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update usuarios.
     */
    data: XOR<usuariosUpdateManyMutationInput, usuariosUncheckedUpdateManyInput>
    /**
     * Filter which usuarios to update
     */
    where?: usuariosWhereInput
    /**
     * Limit how many usuarios to update.
     */
    limit?: number
  }

  /**
   * usuarios upsert
   */
  export type usuariosUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the usuarios
     */
    select?: usuariosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the usuarios
     */
    omit?: usuariosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usuariosInclude<ExtArgs> | null
    /**
     * The filter to search for the usuarios to update in case it exists.
     */
    where: usuariosWhereUniqueInput
    /**
     * In case the usuarios found by the `where` argument doesn't exist, create a new usuarios with this data.
     */
    create: XOR<usuariosCreateInput, usuariosUncheckedCreateInput>
    /**
     * In case the usuarios was found with the provided `where` argument, update it with this data.
     */
    update: XOR<usuariosUpdateInput, usuariosUncheckedUpdateInput>
  }

  /**
   * usuarios delete
   */
  export type usuariosDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the usuarios
     */
    select?: usuariosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the usuarios
     */
    omit?: usuariosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usuariosInclude<ExtArgs> | null
    /**
     * Filter which usuarios to delete.
     */
    where: usuariosWhereUniqueInput
  }

  /**
   * usuarios deleteMany
   */
  export type usuariosDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which usuarios to delete
     */
    where?: usuariosWhereInput
    /**
     * Limit how many usuarios to delete.
     */
    limit?: number
  }

  /**
   * usuarios without action
   */
  export type usuariosDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the usuarios
     */
    select?: usuariosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the usuarios
     */
    omit?: usuariosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usuariosInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const EstacionesScalarFieldEnum: {
    idEstacion: 'idEstacion',
    NombreEstacion: 'NombreEstacion',
    lat: 'lat',
    lon: 'lon',
    Accesible: 'Accesible'
  };

  export type EstacionesScalarFieldEnum = (typeof EstacionesScalarFieldEnum)[keyof typeof EstacionesScalarFieldEnum]


  export const EventosScalarFieldEnum: {
    idEventos: 'idEventos',
    tipo: 'tipo',
    descripcion: 'descripcion',
    fechainicio: 'fechainicio',
    fechafin: 'fechafin',
    severidad: 'severidad',
    factorRetraso: 'factorRetraso'
  };

  export type EventosScalarFieldEnum = (typeof EventosScalarFieldEnum)[keyof typeof EventosScalarFieldEnum]


  export const EventotramoScalarFieldEnum: {
    idEventoTramo: 'idEventoTramo',
    idEvento: 'idEvento',
    idTramo: 'idTramo',
    bloqueaPaso: 'bloqueaPaso'
  };

  export type EventotramoScalarFieldEnum = (typeof EventotramoScalarFieldEnum)[keyof typeof EventotramoScalarFieldEnum]


  export const PosiciontrenScalarFieldEnum: {
    idPosicion: 'idPosicion',
    idTren: 'idTren',
    lat: 'lat',
    lon: 'lon',
    TimeStamp: 'TimeStamp',
    motivo: 'motivo'
  };

  export type PosiciontrenScalarFieldEnum = (typeof PosiciontrenScalarFieldEnum)[keyof typeof PosiciontrenScalarFieldEnum]


  export const Posiciontren_actualScalarFieldEnum: {
    idTren: 'idTren',
    lat: 'lat',
    lon: 'lon',
    progreso: 'progreso',
    estacionActualId: 'estacionActualId',
    siguienteEstacionId: 'siguienteEstacionId',
    updatedAt: 'updatedAt'
  };

  export type Posiciontren_actualScalarFieldEnum = (typeof Posiciontren_actualScalarFieldEnum)[keyof typeof Posiciontren_actualScalarFieldEnum]


  export const RolesScalarFieldEnum: {
    idRoles: 'idRoles',
    NombreRol: 'NombreRol'
  };

  export type RolesScalarFieldEnum = (typeof RolesScalarFieldEnum)[keyof typeof RolesScalarFieldEnum]


  export const RutaestacionScalarFieldEnum: {
    idRutaEstacion: 'idRutaEstacion',
    idRuta: 'idRuta',
    idEstacion: 'idEstacion',
    Orden: 'Orden'
  };

  export type RutaestacionScalarFieldEnum = (typeof RutaestacionScalarFieldEnum)[keyof typeof RutaestacionScalarFieldEnum]


  export const RutasScalarFieldEnum: {
    idRutas: 'idRutas',
    NombreRuta: 'NombreRuta'
  };

  export type RutasScalarFieldEnum = (typeof RutasScalarFieldEnum)[keyof typeof RutasScalarFieldEnum]


  export const TramorutaScalarFieldEnum: {
    idTramoRuta: 'idTramoRuta',
    idRuta: 'idRuta',
    idEstacionInicio: 'idEstacionInicio',
    idEstacionFin: 'idEstacionFin',
    distancia_km: 'distancia_km',
    ordenTramo: 'ordenTramo'
  };

  export type TramorutaScalarFieldEnum = (typeof TramorutaScalarFieldEnum)[keyof typeof TramorutaScalarFieldEnum]


  export const Tramo_reservaScalarFieldEnum: {
    origen: 'origen',
    destino: 'destino',
    ocupadoHasta: 'ocupadoHasta'
  };

  export type Tramo_reservaScalarFieldEnum = (typeof Tramo_reservaScalarFieldEnum)[keyof typeof Tramo_reservaScalarFieldEnum]


  export const TrenesScalarFieldEnum: {
    idTren: 'idTren',
    Nombre: 'Nombre',
    VelocidadKmh: 'VelocidadKmh',
    Estado: 'Estado',
    Avanzando: 'Avanzando'
  };

  export type TrenesScalarFieldEnum = (typeof TrenesScalarFieldEnum)[keyof typeof TrenesScalarFieldEnum]


  export const TrenrutaScalarFieldEnum: {
    idTrenRuta: 'idTrenRuta',
    idTren: 'idTren',
    idRuta: 'idRuta',
    fechainicio: 'fechainicio',
    fechafin: 'fechafin',
    sentidoInverso: 'sentidoInverso',
    destinoPersonalizadoId: 'destinoPersonalizadoId'
  };

  export type TrenrutaScalarFieldEnum = (typeof TrenrutaScalarFieldEnum)[keyof typeof TrenrutaScalarFieldEnum]


  export const UsuariosScalarFieldEnum: {
    idUsuarios: 'idUsuarios',
    nombre: 'nombre',
    email: 'email',
    passwordHash: 'passwordHash',
    idRol: 'idRol',
    activo: 'activo'
  };

  export type UsuariosScalarFieldEnum = (typeof UsuariosScalarFieldEnum)[keyof typeof UsuariosScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const estacionesOrderByRelevanceFieldEnum: {
    NombreEstacion: 'NombreEstacion'
  };

  export type estacionesOrderByRelevanceFieldEnum = (typeof estacionesOrderByRelevanceFieldEnum)[keyof typeof estacionesOrderByRelevanceFieldEnum]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const eventosOrderByRelevanceFieldEnum: {
    tipo: 'tipo',
    descripcion: 'descripcion'
  };

  export type eventosOrderByRelevanceFieldEnum = (typeof eventosOrderByRelevanceFieldEnum)[keyof typeof eventosOrderByRelevanceFieldEnum]


  export const posiciontrenOrderByRelevanceFieldEnum: {
    motivo: 'motivo'
  };

  export type posiciontrenOrderByRelevanceFieldEnum = (typeof posiciontrenOrderByRelevanceFieldEnum)[keyof typeof posiciontrenOrderByRelevanceFieldEnum]


  export const rolesOrderByRelevanceFieldEnum: {
    NombreRol: 'NombreRol'
  };

  export type rolesOrderByRelevanceFieldEnum = (typeof rolesOrderByRelevanceFieldEnum)[keyof typeof rolesOrderByRelevanceFieldEnum]


  export const rutasOrderByRelevanceFieldEnum: {
    NombreRuta: 'NombreRuta'
  };

  export type rutasOrderByRelevanceFieldEnum = (typeof rutasOrderByRelevanceFieldEnum)[keyof typeof rutasOrderByRelevanceFieldEnum]


  export const trenesOrderByRelevanceFieldEnum: {
    Nombre: 'Nombre',
    Estado: 'Estado'
  };

  export type trenesOrderByRelevanceFieldEnum = (typeof trenesOrderByRelevanceFieldEnum)[keyof typeof trenesOrderByRelevanceFieldEnum]


  export const usuariosOrderByRelevanceFieldEnum: {
    nombre: 'nombre',
    email: 'email',
    passwordHash: 'passwordHash'
  };

  export type usuariosOrderByRelevanceFieldEnum = (typeof usuariosOrderByRelevanceFieldEnum)[keyof typeof usuariosOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type estacionesWhereInput = {
    AND?: estacionesWhereInput | estacionesWhereInput[]
    OR?: estacionesWhereInput[]
    NOT?: estacionesWhereInput | estacionesWhereInput[]
    idEstacion?: IntFilter<"estaciones"> | number
    NombreEstacion?: StringFilter<"estaciones"> | string
    lat?: DecimalFilter<"estaciones"> | Decimal | DecimalJsLike | number | string
    lon?: DecimalFilter<"estaciones"> | Decimal | DecimalJsLike | number | string
    Accesible?: BoolFilter<"estaciones"> | boolean
    rutaestacion?: RutaestacionListRelationFilter
    EstacionFin?: TramorutaListRelationFilter
    EstacionInicio?: TramorutaListRelationFilter
    trenrutaDestino?: TrenrutaListRelationFilter
  }

  export type estacionesOrderByWithRelationInput = {
    idEstacion?: SortOrder
    NombreEstacion?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
    Accesible?: SortOrder
    rutaestacion?: rutaestacionOrderByRelationAggregateInput
    EstacionFin?: tramorutaOrderByRelationAggregateInput
    EstacionInicio?: tramorutaOrderByRelationAggregateInput
    trenrutaDestino?: trenrutaOrderByRelationAggregateInput
    _relevance?: estacionesOrderByRelevanceInput
  }

  export type estacionesWhereUniqueInput = Prisma.AtLeast<{
    idEstacion?: number
    NombreEstacion?: string
    AND?: estacionesWhereInput | estacionesWhereInput[]
    OR?: estacionesWhereInput[]
    NOT?: estacionesWhereInput | estacionesWhereInput[]
    lat?: DecimalFilter<"estaciones"> | Decimal | DecimalJsLike | number | string
    lon?: DecimalFilter<"estaciones"> | Decimal | DecimalJsLike | number | string
    Accesible?: BoolFilter<"estaciones"> | boolean
    rutaestacion?: RutaestacionListRelationFilter
    EstacionFin?: TramorutaListRelationFilter
    EstacionInicio?: TramorutaListRelationFilter
    trenrutaDestino?: TrenrutaListRelationFilter
  }, "idEstacion" | "NombreEstacion">

  export type estacionesOrderByWithAggregationInput = {
    idEstacion?: SortOrder
    NombreEstacion?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
    Accesible?: SortOrder
    _count?: estacionesCountOrderByAggregateInput
    _avg?: estacionesAvgOrderByAggregateInput
    _max?: estacionesMaxOrderByAggregateInput
    _min?: estacionesMinOrderByAggregateInput
    _sum?: estacionesSumOrderByAggregateInput
  }

  export type estacionesScalarWhereWithAggregatesInput = {
    AND?: estacionesScalarWhereWithAggregatesInput | estacionesScalarWhereWithAggregatesInput[]
    OR?: estacionesScalarWhereWithAggregatesInput[]
    NOT?: estacionesScalarWhereWithAggregatesInput | estacionesScalarWhereWithAggregatesInput[]
    idEstacion?: IntWithAggregatesFilter<"estaciones"> | number
    NombreEstacion?: StringWithAggregatesFilter<"estaciones"> | string
    lat?: DecimalWithAggregatesFilter<"estaciones"> | Decimal | DecimalJsLike | number | string
    lon?: DecimalWithAggregatesFilter<"estaciones"> | Decimal | DecimalJsLike | number | string
    Accesible?: BoolWithAggregatesFilter<"estaciones"> | boolean
  }

  export type eventosWhereInput = {
    AND?: eventosWhereInput | eventosWhereInput[]
    OR?: eventosWhereInput[]
    NOT?: eventosWhereInput | eventosWhereInput[]
    idEventos?: IntFilter<"eventos"> | number
    tipo?: StringFilter<"eventos"> | string
    descripcion?: StringNullableFilter<"eventos"> | string | null
    fechainicio?: DateTimeFilter<"eventos"> | Date | string
    fechafin?: DateTimeNullableFilter<"eventos"> | Date | string | null
    severidad?: IntFilter<"eventos"> | number
    factorRetraso?: DecimalNullableFilter<"eventos"> | Decimal | DecimalJsLike | number | string | null
    eventotramo?: EventotramoListRelationFilter
  }

  export type eventosOrderByWithRelationInput = {
    idEventos?: SortOrder
    tipo?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    fechainicio?: SortOrder
    fechafin?: SortOrderInput | SortOrder
    severidad?: SortOrder
    factorRetraso?: SortOrderInput | SortOrder
    eventotramo?: eventotramoOrderByRelationAggregateInput
    _relevance?: eventosOrderByRelevanceInput
  }

  export type eventosWhereUniqueInput = Prisma.AtLeast<{
    idEventos?: number
    AND?: eventosWhereInput | eventosWhereInput[]
    OR?: eventosWhereInput[]
    NOT?: eventosWhereInput | eventosWhereInput[]
    tipo?: StringFilter<"eventos"> | string
    descripcion?: StringNullableFilter<"eventos"> | string | null
    fechainicio?: DateTimeFilter<"eventos"> | Date | string
    fechafin?: DateTimeNullableFilter<"eventos"> | Date | string | null
    severidad?: IntFilter<"eventos"> | number
    factorRetraso?: DecimalNullableFilter<"eventos"> | Decimal | DecimalJsLike | number | string | null
    eventotramo?: EventotramoListRelationFilter
  }, "idEventos">

  export type eventosOrderByWithAggregationInput = {
    idEventos?: SortOrder
    tipo?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    fechainicio?: SortOrder
    fechafin?: SortOrderInput | SortOrder
    severidad?: SortOrder
    factorRetraso?: SortOrderInput | SortOrder
    _count?: eventosCountOrderByAggregateInput
    _avg?: eventosAvgOrderByAggregateInput
    _max?: eventosMaxOrderByAggregateInput
    _min?: eventosMinOrderByAggregateInput
    _sum?: eventosSumOrderByAggregateInput
  }

  export type eventosScalarWhereWithAggregatesInput = {
    AND?: eventosScalarWhereWithAggregatesInput | eventosScalarWhereWithAggregatesInput[]
    OR?: eventosScalarWhereWithAggregatesInput[]
    NOT?: eventosScalarWhereWithAggregatesInput | eventosScalarWhereWithAggregatesInput[]
    idEventos?: IntWithAggregatesFilter<"eventos"> | number
    tipo?: StringWithAggregatesFilter<"eventos"> | string
    descripcion?: StringNullableWithAggregatesFilter<"eventos"> | string | null
    fechainicio?: DateTimeWithAggregatesFilter<"eventos"> | Date | string
    fechafin?: DateTimeNullableWithAggregatesFilter<"eventos"> | Date | string | null
    severidad?: IntWithAggregatesFilter<"eventos"> | number
    factorRetraso?: DecimalNullableWithAggregatesFilter<"eventos"> | Decimal | DecimalJsLike | number | string | null
  }

  export type eventotramoWhereInput = {
    AND?: eventotramoWhereInput | eventotramoWhereInput[]
    OR?: eventotramoWhereInput[]
    NOT?: eventotramoWhereInput | eventotramoWhereInput[]
    idEventoTramo?: IntFilter<"eventotramo"> | number
    idEvento?: IntFilter<"eventotramo"> | number
    idTramo?: IntFilter<"eventotramo"> | number
    bloqueaPaso?: BoolFilter<"eventotramo"> | boolean
    eventos?: XOR<EventosScalarRelationFilter, eventosWhereInput>
    tramoruta?: XOR<TramorutaScalarRelationFilter, tramorutaWhereInput>
  }

  export type eventotramoOrderByWithRelationInput = {
    idEventoTramo?: SortOrder
    idEvento?: SortOrder
    idTramo?: SortOrder
    bloqueaPaso?: SortOrder
    eventos?: eventosOrderByWithRelationInput
    tramoruta?: tramorutaOrderByWithRelationInput
  }

  export type eventotramoWhereUniqueInput = Prisma.AtLeast<{
    idEventoTramo?: number
    AND?: eventotramoWhereInput | eventotramoWhereInput[]
    OR?: eventotramoWhereInput[]
    NOT?: eventotramoWhereInput | eventotramoWhereInput[]
    idEvento?: IntFilter<"eventotramo"> | number
    idTramo?: IntFilter<"eventotramo"> | number
    bloqueaPaso?: BoolFilter<"eventotramo"> | boolean
    eventos?: XOR<EventosScalarRelationFilter, eventosWhereInput>
    tramoruta?: XOR<TramorutaScalarRelationFilter, tramorutaWhereInput>
  }, "idEventoTramo">

  export type eventotramoOrderByWithAggregationInput = {
    idEventoTramo?: SortOrder
    idEvento?: SortOrder
    idTramo?: SortOrder
    bloqueaPaso?: SortOrder
    _count?: eventotramoCountOrderByAggregateInput
    _avg?: eventotramoAvgOrderByAggregateInput
    _max?: eventotramoMaxOrderByAggregateInput
    _min?: eventotramoMinOrderByAggregateInput
    _sum?: eventotramoSumOrderByAggregateInput
  }

  export type eventotramoScalarWhereWithAggregatesInput = {
    AND?: eventotramoScalarWhereWithAggregatesInput | eventotramoScalarWhereWithAggregatesInput[]
    OR?: eventotramoScalarWhereWithAggregatesInput[]
    NOT?: eventotramoScalarWhereWithAggregatesInput | eventotramoScalarWhereWithAggregatesInput[]
    idEventoTramo?: IntWithAggregatesFilter<"eventotramo"> | number
    idEvento?: IntWithAggregatesFilter<"eventotramo"> | number
    idTramo?: IntWithAggregatesFilter<"eventotramo"> | number
    bloqueaPaso?: BoolWithAggregatesFilter<"eventotramo"> | boolean
  }

  export type posiciontrenWhereInput = {
    AND?: posiciontrenWhereInput | posiciontrenWhereInput[]
    OR?: posiciontrenWhereInput[]
    NOT?: posiciontrenWhereInput | posiciontrenWhereInput[]
    idPosicion?: IntFilter<"posiciontren"> | number
    idTren?: IntFilter<"posiciontren"> | number
    lat?: DecimalFilter<"posiciontren"> | Decimal | DecimalJsLike | number | string
    lon?: DecimalFilter<"posiciontren"> | Decimal | DecimalJsLike | number | string
    TimeStamp?: DateTimeFilter<"posiciontren"> | Date | string
    motivo?: StringNullableFilter<"posiciontren"> | string | null
    trenes?: XOR<TrenesScalarRelationFilter, trenesWhereInput>
  }

  export type posiciontrenOrderByWithRelationInput = {
    idPosicion?: SortOrder
    idTren?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
    TimeStamp?: SortOrder
    motivo?: SortOrderInput | SortOrder
    trenes?: trenesOrderByWithRelationInput
    _relevance?: posiciontrenOrderByRelevanceInput
  }

  export type posiciontrenWhereUniqueInput = Prisma.AtLeast<{
    idPosicion?: number
    AND?: posiciontrenWhereInput | posiciontrenWhereInput[]
    OR?: posiciontrenWhereInput[]
    NOT?: posiciontrenWhereInput | posiciontrenWhereInput[]
    idTren?: IntFilter<"posiciontren"> | number
    lat?: DecimalFilter<"posiciontren"> | Decimal | DecimalJsLike | number | string
    lon?: DecimalFilter<"posiciontren"> | Decimal | DecimalJsLike | number | string
    TimeStamp?: DateTimeFilter<"posiciontren"> | Date | string
    motivo?: StringNullableFilter<"posiciontren"> | string | null
    trenes?: XOR<TrenesScalarRelationFilter, trenesWhereInput>
  }, "idPosicion">

  export type posiciontrenOrderByWithAggregationInput = {
    idPosicion?: SortOrder
    idTren?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
    TimeStamp?: SortOrder
    motivo?: SortOrderInput | SortOrder
    _count?: posiciontrenCountOrderByAggregateInput
    _avg?: posiciontrenAvgOrderByAggregateInput
    _max?: posiciontrenMaxOrderByAggregateInput
    _min?: posiciontrenMinOrderByAggregateInput
    _sum?: posiciontrenSumOrderByAggregateInput
  }

  export type posiciontrenScalarWhereWithAggregatesInput = {
    AND?: posiciontrenScalarWhereWithAggregatesInput | posiciontrenScalarWhereWithAggregatesInput[]
    OR?: posiciontrenScalarWhereWithAggregatesInput[]
    NOT?: posiciontrenScalarWhereWithAggregatesInput | posiciontrenScalarWhereWithAggregatesInput[]
    idPosicion?: IntWithAggregatesFilter<"posiciontren"> | number
    idTren?: IntWithAggregatesFilter<"posiciontren"> | number
    lat?: DecimalWithAggregatesFilter<"posiciontren"> | Decimal | DecimalJsLike | number | string
    lon?: DecimalWithAggregatesFilter<"posiciontren"> | Decimal | DecimalJsLike | number | string
    TimeStamp?: DateTimeWithAggregatesFilter<"posiciontren"> | Date | string
    motivo?: StringNullableWithAggregatesFilter<"posiciontren"> | string | null
  }

  export type posiciontren_actualWhereInput = {
    AND?: posiciontren_actualWhereInput | posiciontren_actualWhereInput[]
    OR?: posiciontren_actualWhereInput[]
    NOT?: posiciontren_actualWhereInput | posiciontren_actualWhereInput[]
    idTren?: IntFilter<"posiciontren_actual"> | number
    lat?: DecimalFilter<"posiciontren_actual"> | Decimal | DecimalJsLike | number | string
    lon?: DecimalFilter<"posiciontren_actual"> | Decimal | DecimalJsLike | number | string
    progreso?: FloatFilter<"posiciontren_actual"> | number
    estacionActualId?: IntFilter<"posiciontren_actual"> | number
    siguienteEstacionId?: IntNullableFilter<"posiciontren_actual"> | number | null
    updatedAt?: DateTimeFilter<"posiciontren_actual"> | Date | string
    trenes?: XOR<TrenesScalarRelationFilter, trenesWhereInput>
  }

  export type posiciontren_actualOrderByWithRelationInput = {
    idTren?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
    progreso?: SortOrder
    estacionActualId?: SortOrder
    siguienteEstacionId?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    trenes?: trenesOrderByWithRelationInput
  }

  export type posiciontren_actualWhereUniqueInput = Prisma.AtLeast<{
    idTren?: number
    AND?: posiciontren_actualWhereInput | posiciontren_actualWhereInput[]
    OR?: posiciontren_actualWhereInput[]
    NOT?: posiciontren_actualWhereInput | posiciontren_actualWhereInput[]
    lat?: DecimalFilter<"posiciontren_actual"> | Decimal | DecimalJsLike | number | string
    lon?: DecimalFilter<"posiciontren_actual"> | Decimal | DecimalJsLike | number | string
    progreso?: FloatFilter<"posiciontren_actual"> | number
    estacionActualId?: IntFilter<"posiciontren_actual"> | number
    siguienteEstacionId?: IntNullableFilter<"posiciontren_actual"> | number | null
    updatedAt?: DateTimeFilter<"posiciontren_actual"> | Date | string
    trenes?: XOR<TrenesScalarRelationFilter, trenesWhereInput>
  }, "idTren">

  export type posiciontren_actualOrderByWithAggregationInput = {
    idTren?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
    progreso?: SortOrder
    estacionActualId?: SortOrder
    siguienteEstacionId?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    _count?: posiciontren_actualCountOrderByAggregateInput
    _avg?: posiciontren_actualAvgOrderByAggregateInput
    _max?: posiciontren_actualMaxOrderByAggregateInput
    _min?: posiciontren_actualMinOrderByAggregateInput
    _sum?: posiciontren_actualSumOrderByAggregateInput
  }

  export type posiciontren_actualScalarWhereWithAggregatesInput = {
    AND?: posiciontren_actualScalarWhereWithAggregatesInput | posiciontren_actualScalarWhereWithAggregatesInput[]
    OR?: posiciontren_actualScalarWhereWithAggregatesInput[]
    NOT?: posiciontren_actualScalarWhereWithAggregatesInput | posiciontren_actualScalarWhereWithAggregatesInput[]
    idTren?: IntWithAggregatesFilter<"posiciontren_actual"> | number
    lat?: DecimalWithAggregatesFilter<"posiciontren_actual"> | Decimal | DecimalJsLike | number | string
    lon?: DecimalWithAggregatesFilter<"posiciontren_actual"> | Decimal | DecimalJsLike | number | string
    progreso?: FloatWithAggregatesFilter<"posiciontren_actual"> | number
    estacionActualId?: IntWithAggregatesFilter<"posiciontren_actual"> | number
    siguienteEstacionId?: IntNullableWithAggregatesFilter<"posiciontren_actual"> | number | null
    updatedAt?: DateTimeWithAggregatesFilter<"posiciontren_actual"> | Date | string
  }

  export type rolesWhereInput = {
    AND?: rolesWhereInput | rolesWhereInput[]
    OR?: rolesWhereInput[]
    NOT?: rolesWhereInput | rolesWhereInput[]
    idRoles?: IntFilter<"roles"> | number
    NombreRol?: StringFilter<"roles"> | string
    usuarios?: UsuariosListRelationFilter
  }

  export type rolesOrderByWithRelationInput = {
    idRoles?: SortOrder
    NombreRol?: SortOrder
    usuarios?: usuariosOrderByRelationAggregateInput
    _relevance?: rolesOrderByRelevanceInput
  }

  export type rolesWhereUniqueInput = Prisma.AtLeast<{
    idRoles?: number
    AND?: rolesWhereInput | rolesWhereInput[]
    OR?: rolesWhereInput[]
    NOT?: rolesWhereInput | rolesWhereInput[]
    NombreRol?: StringFilter<"roles"> | string
    usuarios?: UsuariosListRelationFilter
  }, "idRoles">

  export type rolesOrderByWithAggregationInput = {
    idRoles?: SortOrder
    NombreRol?: SortOrder
    _count?: rolesCountOrderByAggregateInput
    _avg?: rolesAvgOrderByAggregateInput
    _max?: rolesMaxOrderByAggregateInput
    _min?: rolesMinOrderByAggregateInput
    _sum?: rolesSumOrderByAggregateInput
  }

  export type rolesScalarWhereWithAggregatesInput = {
    AND?: rolesScalarWhereWithAggregatesInput | rolesScalarWhereWithAggregatesInput[]
    OR?: rolesScalarWhereWithAggregatesInput[]
    NOT?: rolesScalarWhereWithAggregatesInput | rolesScalarWhereWithAggregatesInput[]
    idRoles?: IntWithAggregatesFilter<"roles"> | number
    NombreRol?: StringWithAggregatesFilter<"roles"> | string
  }

  export type rutaestacionWhereInput = {
    AND?: rutaestacionWhereInput | rutaestacionWhereInput[]
    OR?: rutaestacionWhereInput[]
    NOT?: rutaestacionWhereInput | rutaestacionWhereInput[]
    idRutaEstacion?: IntFilter<"rutaestacion"> | number
    idRuta?: IntFilter<"rutaestacion"> | number
    idEstacion?: IntFilter<"rutaestacion"> | number
    Orden?: IntFilter<"rutaestacion"> | number
    estaciones?: XOR<EstacionesScalarRelationFilter, estacionesWhereInput>
    rutas?: XOR<RutasScalarRelationFilter, rutasWhereInput>
  }

  export type rutaestacionOrderByWithRelationInput = {
    idRutaEstacion?: SortOrder
    idRuta?: SortOrder
    idEstacion?: SortOrder
    Orden?: SortOrder
    estaciones?: estacionesOrderByWithRelationInput
    rutas?: rutasOrderByWithRelationInput
  }

  export type rutaestacionWhereUniqueInput = Prisma.AtLeast<{
    idRutaEstacion?: number
    idRuta_idEstacion?: rutaestacionIdRutaIdEstacionCompoundUniqueInput
    idRuta_Orden?: rutaestacionIdRutaOrdenCompoundUniqueInput
    AND?: rutaestacionWhereInput | rutaestacionWhereInput[]
    OR?: rutaestacionWhereInput[]
    NOT?: rutaestacionWhereInput | rutaestacionWhereInput[]
    idRuta?: IntFilter<"rutaestacion"> | number
    idEstacion?: IntFilter<"rutaestacion"> | number
    Orden?: IntFilter<"rutaestacion"> | number
    estaciones?: XOR<EstacionesScalarRelationFilter, estacionesWhereInput>
    rutas?: XOR<RutasScalarRelationFilter, rutasWhereInput>
  }, "idRutaEstacion" | "idRuta_idEstacion" | "idRuta_Orden">

  export type rutaestacionOrderByWithAggregationInput = {
    idRutaEstacion?: SortOrder
    idRuta?: SortOrder
    idEstacion?: SortOrder
    Orden?: SortOrder
    _count?: rutaestacionCountOrderByAggregateInput
    _avg?: rutaestacionAvgOrderByAggregateInput
    _max?: rutaestacionMaxOrderByAggregateInput
    _min?: rutaestacionMinOrderByAggregateInput
    _sum?: rutaestacionSumOrderByAggregateInput
  }

  export type rutaestacionScalarWhereWithAggregatesInput = {
    AND?: rutaestacionScalarWhereWithAggregatesInput | rutaestacionScalarWhereWithAggregatesInput[]
    OR?: rutaestacionScalarWhereWithAggregatesInput[]
    NOT?: rutaestacionScalarWhereWithAggregatesInput | rutaestacionScalarWhereWithAggregatesInput[]
    idRutaEstacion?: IntWithAggregatesFilter<"rutaestacion"> | number
    idRuta?: IntWithAggregatesFilter<"rutaestacion"> | number
    idEstacion?: IntWithAggregatesFilter<"rutaestacion"> | number
    Orden?: IntWithAggregatesFilter<"rutaestacion"> | number
  }

  export type rutasWhereInput = {
    AND?: rutasWhereInput | rutasWhereInput[]
    OR?: rutasWhereInput[]
    NOT?: rutasWhereInput | rutasWhereInput[]
    idRutas?: IntFilter<"rutas"> | number
    NombreRuta?: StringFilter<"rutas"> | string
    rutaestacion?: RutaestacionListRelationFilter
    tramoruta?: TramorutaListRelationFilter
    trenruta?: TrenrutaListRelationFilter
  }

  export type rutasOrderByWithRelationInput = {
    idRutas?: SortOrder
    NombreRuta?: SortOrder
    rutaestacion?: rutaestacionOrderByRelationAggregateInput
    tramoruta?: tramorutaOrderByRelationAggregateInput
    trenruta?: trenrutaOrderByRelationAggregateInput
    _relevance?: rutasOrderByRelevanceInput
  }

  export type rutasWhereUniqueInput = Prisma.AtLeast<{
    idRutas?: number
    NombreRuta?: string
    AND?: rutasWhereInput | rutasWhereInput[]
    OR?: rutasWhereInput[]
    NOT?: rutasWhereInput | rutasWhereInput[]
    rutaestacion?: RutaestacionListRelationFilter
    tramoruta?: TramorutaListRelationFilter
    trenruta?: TrenrutaListRelationFilter
  }, "idRutas" | "NombreRuta">

  export type rutasOrderByWithAggregationInput = {
    idRutas?: SortOrder
    NombreRuta?: SortOrder
    _count?: rutasCountOrderByAggregateInput
    _avg?: rutasAvgOrderByAggregateInput
    _max?: rutasMaxOrderByAggregateInput
    _min?: rutasMinOrderByAggregateInput
    _sum?: rutasSumOrderByAggregateInput
  }

  export type rutasScalarWhereWithAggregatesInput = {
    AND?: rutasScalarWhereWithAggregatesInput | rutasScalarWhereWithAggregatesInput[]
    OR?: rutasScalarWhereWithAggregatesInput[]
    NOT?: rutasScalarWhereWithAggregatesInput | rutasScalarWhereWithAggregatesInput[]
    idRutas?: IntWithAggregatesFilter<"rutas"> | number
    NombreRuta?: StringWithAggregatesFilter<"rutas"> | string
  }

  export type tramorutaWhereInput = {
    AND?: tramorutaWhereInput | tramorutaWhereInput[]
    OR?: tramorutaWhereInput[]
    NOT?: tramorutaWhereInput | tramorutaWhereInput[]
    idTramoRuta?: IntFilter<"tramoruta"> | number
    idRuta?: IntFilter<"tramoruta"> | number
    idEstacionInicio?: IntFilter<"tramoruta"> | number
    idEstacionFin?: IntFilter<"tramoruta"> | number
    distancia_km?: DecimalFilter<"tramoruta"> | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntFilter<"tramoruta"> | number
    eventotramo?: EventotramoListRelationFilter
    EstacionFin?: XOR<EstacionesScalarRelationFilter, estacionesWhereInput>
    EstacionInicio?: XOR<EstacionesScalarRelationFilter, estacionesWhereInput>
    rutas?: XOR<RutasScalarRelationFilter, rutasWhereInput>
  }

  export type tramorutaOrderByWithRelationInput = {
    idTramoRuta?: SortOrder
    idRuta?: SortOrder
    idEstacionInicio?: SortOrder
    idEstacionFin?: SortOrder
    distancia_km?: SortOrder
    ordenTramo?: SortOrder
    eventotramo?: eventotramoOrderByRelationAggregateInput
    EstacionFin?: estacionesOrderByWithRelationInput
    EstacionInicio?: estacionesOrderByWithRelationInput
    rutas?: rutasOrderByWithRelationInput
  }

  export type tramorutaWhereUniqueInput = Prisma.AtLeast<{
    idTramoRuta?: number
    idRuta_ordenTramo?: tramorutaIdRutaOrdenTramoCompoundUniqueInput
    AND?: tramorutaWhereInput | tramorutaWhereInput[]
    OR?: tramorutaWhereInput[]
    NOT?: tramorutaWhereInput | tramorutaWhereInput[]
    idRuta?: IntFilter<"tramoruta"> | number
    idEstacionInicio?: IntFilter<"tramoruta"> | number
    idEstacionFin?: IntFilter<"tramoruta"> | number
    distancia_km?: DecimalFilter<"tramoruta"> | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntFilter<"tramoruta"> | number
    eventotramo?: EventotramoListRelationFilter
    EstacionFin?: XOR<EstacionesScalarRelationFilter, estacionesWhereInput>
    EstacionInicio?: XOR<EstacionesScalarRelationFilter, estacionesWhereInput>
    rutas?: XOR<RutasScalarRelationFilter, rutasWhereInput>
  }, "idTramoRuta" | "idRuta_ordenTramo">

  export type tramorutaOrderByWithAggregationInput = {
    idTramoRuta?: SortOrder
    idRuta?: SortOrder
    idEstacionInicio?: SortOrder
    idEstacionFin?: SortOrder
    distancia_km?: SortOrder
    ordenTramo?: SortOrder
    _count?: tramorutaCountOrderByAggregateInput
    _avg?: tramorutaAvgOrderByAggregateInput
    _max?: tramorutaMaxOrderByAggregateInput
    _min?: tramorutaMinOrderByAggregateInput
    _sum?: tramorutaSumOrderByAggregateInput
  }

  export type tramorutaScalarWhereWithAggregatesInput = {
    AND?: tramorutaScalarWhereWithAggregatesInput | tramorutaScalarWhereWithAggregatesInput[]
    OR?: tramorutaScalarWhereWithAggregatesInput[]
    NOT?: tramorutaScalarWhereWithAggregatesInput | tramorutaScalarWhereWithAggregatesInput[]
    idTramoRuta?: IntWithAggregatesFilter<"tramoruta"> | number
    idRuta?: IntWithAggregatesFilter<"tramoruta"> | number
    idEstacionInicio?: IntWithAggregatesFilter<"tramoruta"> | number
    idEstacionFin?: IntWithAggregatesFilter<"tramoruta"> | number
    distancia_km?: DecimalWithAggregatesFilter<"tramoruta"> | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntWithAggregatesFilter<"tramoruta"> | number
  }

  export type tramo_reservaWhereInput = {
    AND?: tramo_reservaWhereInput | tramo_reservaWhereInput[]
    OR?: tramo_reservaWhereInput[]
    NOT?: tramo_reservaWhereInput | tramo_reservaWhereInput[]
    origen?: IntFilter<"tramo_reserva"> | number
    destino?: IntFilter<"tramo_reserva"> | number
    ocupadoHasta?: DateTimeFilter<"tramo_reserva"> | Date | string
  }

  export type tramo_reservaOrderByWithRelationInput = {
    origen?: SortOrder
    destino?: SortOrder
    ocupadoHasta?: SortOrder
  }

  export type tramo_reservaWhereUniqueInput = Prisma.AtLeast<{
    origen_destino?: tramo_reservaOrigenDestinoCompoundUniqueInput
    AND?: tramo_reservaWhereInput | tramo_reservaWhereInput[]
    OR?: tramo_reservaWhereInput[]
    NOT?: tramo_reservaWhereInput | tramo_reservaWhereInput[]
    origen?: IntFilter<"tramo_reserva"> | number
    destino?: IntFilter<"tramo_reserva"> | number
    ocupadoHasta?: DateTimeFilter<"tramo_reserva"> | Date | string
  }, "origen_destino">

  export type tramo_reservaOrderByWithAggregationInput = {
    origen?: SortOrder
    destino?: SortOrder
    ocupadoHasta?: SortOrder
    _count?: tramo_reservaCountOrderByAggregateInput
    _avg?: tramo_reservaAvgOrderByAggregateInput
    _max?: tramo_reservaMaxOrderByAggregateInput
    _min?: tramo_reservaMinOrderByAggregateInput
    _sum?: tramo_reservaSumOrderByAggregateInput
  }

  export type tramo_reservaScalarWhereWithAggregatesInput = {
    AND?: tramo_reservaScalarWhereWithAggregatesInput | tramo_reservaScalarWhereWithAggregatesInput[]
    OR?: tramo_reservaScalarWhereWithAggregatesInput[]
    NOT?: tramo_reservaScalarWhereWithAggregatesInput | tramo_reservaScalarWhereWithAggregatesInput[]
    origen?: IntWithAggregatesFilter<"tramo_reserva"> | number
    destino?: IntWithAggregatesFilter<"tramo_reserva"> | number
    ocupadoHasta?: DateTimeWithAggregatesFilter<"tramo_reserva"> | Date | string
  }

  export type trenesWhereInput = {
    AND?: trenesWhereInput | trenesWhereInput[]
    OR?: trenesWhereInput[]
    NOT?: trenesWhereInput | trenesWhereInput[]
    idTren?: IntFilter<"trenes"> | number
    Nombre?: StringFilter<"trenes"> | string
    VelocidadKmh?: IntFilter<"trenes"> | number
    Estado?: StringFilter<"trenes"> | string
    Avanzando?: BoolFilter<"trenes"> | boolean
    posiciontren?: PosiciontrenListRelationFilter
    posiciontren_actual?: XOR<Posiciontren_actualNullableScalarRelationFilter, posiciontren_actualWhereInput> | null
    trenruta?: TrenrutaListRelationFilter
  }

  export type trenesOrderByWithRelationInput = {
    idTren?: SortOrder
    Nombre?: SortOrder
    VelocidadKmh?: SortOrder
    Estado?: SortOrder
    Avanzando?: SortOrder
    posiciontren?: posiciontrenOrderByRelationAggregateInput
    posiciontren_actual?: posiciontren_actualOrderByWithRelationInput
    trenruta?: trenrutaOrderByRelationAggregateInput
    _relevance?: trenesOrderByRelevanceInput
  }

  export type trenesWhereUniqueInput = Prisma.AtLeast<{
    idTren?: number
    AND?: trenesWhereInput | trenesWhereInput[]
    OR?: trenesWhereInput[]
    NOT?: trenesWhereInput | trenesWhereInput[]
    Nombre?: StringFilter<"trenes"> | string
    VelocidadKmh?: IntFilter<"trenes"> | number
    Estado?: StringFilter<"trenes"> | string
    Avanzando?: BoolFilter<"trenes"> | boolean
    posiciontren?: PosiciontrenListRelationFilter
    posiciontren_actual?: XOR<Posiciontren_actualNullableScalarRelationFilter, posiciontren_actualWhereInput> | null
    trenruta?: TrenrutaListRelationFilter
  }, "idTren">

  export type trenesOrderByWithAggregationInput = {
    idTren?: SortOrder
    Nombre?: SortOrder
    VelocidadKmh?: SortOrder
    Estado?: SortOrder
    Avanzando?: SortOrder
    _count?: trenesCountOrderByAggregateInput
    _avg?: trenesAvgOrderByAggregateInput
    _max?: trenesMaxOrderByAggregateInput
    _min?: trenesMinOrderByAggregateInput
    _sum?: trenesSumOrderByAggregateInput
  }

  export type trenesScalarWhereWithAggregatesInput = {
    AND?: trenesScalarWhereWithAggregatesInput | trenesScalarWhereWithAggregatesInput[]
    OR?: trenesScalarWhereWithAggregatesInput[]
    NOT?: trenesScalarWhereWithAggregatesInput | trenesScalarWhereWithAggregatesInput[]
    idTren?: IntWithAggregatesFilter<"trenes"> | number
    Nombre?: StringWithAggregatesFilter<"trenes"> | string
    VelocidadKmh?: IntWithAggregatesFilter<"trenes"> | number
    Estado?: StringWithAggregatesFilter<"trenes"> | string
    Avanzando?: BoolWithAggregatesFilter<"trenes"> | boolean
  }

  export type trenrutaWhereInput = {
    AND?: trenrutaWhereInput | trenrutaWhereInput[]
    OR?: trenrutaWhereInput[]
    NOT?: trenrutaWhereInput | trenrutaWhereInput[]
    idTrenRuta?: IntFilter<"trenruta"> | number
    idTren?: IntFilter<"trenruta"> | number
    idRuta?: IntNullableFilter<"trenruta"> | number | null
    fechainicio?: DateTimeFilter<"trenruta"> | Date | string
    fechafin?: DateTimeNullableFilter<"trenruta"> | Date | string | null
    sentidoInverso?: BoolFilter<"trenruta"> | boolean
    destinoPersonalizadoId?: IntNullableFilter<"trenruta"> | number | null
    rutas?: XOR<RutasNullableScalarRelationFilter, rutasWhereInput> | null
    trenes?: XOR<TrenesScalarRelationFilter, trenesWhereInput>
    destinoPersonalizado?: XOR<EstacionesNullableScalarRelationFilter, estacionesWhereInput> | null
  }

  export type trenrutaOrderByWithRelationInput = {
    idTrenRuta?: SortOrder
    idTren?: SortOrder
    idRuta?: SortOrderInput | SortOrder
    fechainicio?: SortOrder
    fechafin?: SortOrderInput | SortOrder
    sentidoInverso?: SortOrder
    destinoPersonalizadoId?: SortOrderInput | SortOrder
    rutas?: rutasOrderByWithRelationInput
    trenes?: trenesOrderByWithRelationInput
    destinoPersonalizado?: estacionesOrderByWithRelationInput
  }

  export type trenrutaWhereUniqueInput = Prisma.AtLeast<{
    idTrenRuta?: number
    AND?: trenrutaWhereInput | trenrutaWhereInput[]
    OR?: trenrutaWhereInput[]
    NOT?: trenrutaWhereInput | trenrutaWhereInput[]
    idTren?: IntFilter<"trenruta"> | number
    idRuta?: IntNullableFilter<"trenruta"> | number | null
    fechainicio?: DateTimeFilter<"trenruta"> | Date | string
    fechafin?: DateTimeNullableFilter<"trenruta"> | Date | string | null
    sentidoInverso?: BoolFilter<"trenruta"> | boolean
    destinoPersonalizadoId?: IntNullableFilter<"trenruta"> | number | null
    rutas?: XOR<RutasNullableScalarRelationFilter, rutasWhereInput> | null
    trenes?: XOR<TrenesScalarRelationFilter, trenesWhereInput>
    destinoPersonalizado?: XOR<EstacionesNullableScalarRelationFilter, estacionesWhereInput> | null
  }, "idTrenRuta">

  export type trenrutaOrderByWithAggregationInput = {
    idTrenRuta?: SortOrder
    idTren?: SortOrder
    idRuta?: SortOrderInput | SortOrder
    fechainicio?: SortOrder
    fechafin?: SortOrderInput | SortOrder
    sentidoInverso?: SortOrder
    destinoPersonalizadoId?: SortOrderInput | SortOrder
    _count?: trenrutaCountOrderByAggregateInput
    _avg?: trenrutaAvgOrderByAggregateInput
    _max?: trenrutaMaxOrderByAggregateInput
    _min?: trenrutaMinOrderByAggregateInput
    _sum?: trenrutaSumOrderByAggregateInput
  }

  export type trenrutaScalarWhereWithAggregatesInput = {
    AND?: trenrutaScalarWhereWithAggregatesInput | trenrutaScalarWhereWithAggregatesInput[]
    OR?: trenrutaScalarWhereWithAggregatesInput[]
    NOT?: trenrutaScalarWhereWithAggregatesInput | trenrutaScalarWhereWithAggregatesInput[]
    idTrenRuta?: IntWithAggregatesFilter<"trenruta"> | number
    idTren?: IntWithAggregatesFilter<"trenruta"> | number
    idRuta?: IntNullableWithAggregatesFilter<"trenruta"> | number | null
    fechainicio?: DateTimeWithAggregatesFilter<"trenruta"> | Date | string
    fechafin?: DateTimeNullableWithAggregatesFilter<"trenruta"> | Date | string | null
    sentidoInverso?: BoolWithAggregatesFilter<"trenruta"> | boolean
    destinoPersonalizadoId?: IntNullableWithAggregatesFilter<"trenruta"> | number | null
  }

  export type usuariosWhereInput = {
    AND?: usuariosWhereInput | usuariosWhereInput[]
    OR?: usuariosWhereInput[]
    NOT?: usuariosWhereInput | usuariosWhereInput[]
    idUsuarios?: IntFilter<"usuarios"> | number
    nombre?: StringFilter<"usuarios"> | string
    email?: StringFilter<"usuarios"> | string
    passwordHash?: StringFilter<"usuarios"> | string
    idRol?: IntFilter<"usuarios"> | number
    activo?: BoolFilter<"usuarios"> | boolean
    roles?: XOR<RolesScalarRelationFilter, rolesWhereInput>
  }

  export type usuariosOrderByWithRelationInput = {
    idUsuarios?: SortOrder
    nombre?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    idRol?: SortOrder
    activo?: SortOrder
    roles?: rolesOrderByWithRelationInput
    _relevance?: usuariosOrderByRelevanceInput
  }

  export type usuariosWhereUniqueInput = Prisma.AtLeast<{
    idUsuarios?: number
    email?: string
    AND?: usuariosWhereInput | usuariosWhereInput[]
    OR?: usuariosWhereInput[]
    NOT?: usuariosWhereInput | usuariosWhereInput[]
    nombre?: StringFilter<"usuarios"> | string
    passwordHash?: StringFilter<"usuarios"> | string
    idRol?: IntFilter<"usuarios"> | number
    activo?: BoolFilter<"usuarios"> | boolean
    roles?: XOR<RolesScalarRelationFilter, rolesWhereInput>
  }, "idUsuarios" | "email">

  export type usuariosOrderByWithAggregationInput = {
    idUsuarios?: SortOrder
    nombre?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    idRol?: SortOrder
    activo?: SortOrder
    _count?: usuariosCountOrderByAggregateInput
    _avg?: usuariosAvgOrderByAggregateInput
    _max?: usuariosMaxOrderByAggregateInput
    _min?: usuariosMinOrderByAggregateInput
    _sum?: usuariosSumOrderByAggregateInput
  }

  export type usuariosScalarWhereWithAggregatesInput = {
    AND?: usuariosScalarWhereWithAggregatesInput | usuariosScalarWhereWithAggregatesInput[]
    OR?: usuariosScalarWhereWithAggregatesInput[]
    NOT?: usuariosScalarWhereWithAggregatesInput | usuariosScalarWhereWithAggregatesInput[]
    idUsuarios?: IntWithAggregatesFilter<"usuarios"> | number
    nombre?: StringWithAggregatesFilter<"usuarios"> | string
    email?: StringWithAggregatesFilter<"usuarios"> | string
    passwordHash?: StringWithAggregatesFilter<"usuarios"> | string
    idRol?: IntWithAggregatesFilter<"usuarios"> | number
    activo?: BoolWithAggregatesFilter<"usuarios"> | boolean
  }

  export type estacionesCreateInput = {
    NombreEstacion: string
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    Accesible?: boolean
    rutaestacion?: rutaestacionCreateNestedManyWithoutEstacionesInput
    EstacionFin?: tramorutaCreateNestedManyWithoutEstacionFinInput
    EstacionInicio?: tramorutaCreateNestedManyWithoutEstacionInicioInput
    trenrutaDestino?: trenrutaCreateNestedManyWithoutDestinoPersonalizadoInput
  }

  export type estacionesUncheckedCreateInput = {
    idEstacion?: number
    NombreEstacion: string
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    Accesible?: boolean
    rutaestacion?: rutaestacionUncheckedCreateNestedManyWithoutEstacionesInput
    EstacionFin?: tramorutaUncheckedCreateNestedManyWithoutEstacionFinInput
    EstacionInicio?: tramorutaUncheckedCreateNestedManyWithoutEstacionInicioInput
    trenrutaDestino?: trenrutaUncheckedCreateNestedManyWithoutDestinoPersonalizadoInput
  }

  export type estacionesUpdateInput = {
    NombreEstacion?: StringFieldUpdateOperationsInput | string
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Accesible?: BoolFieldUpdateOperationsInput | boolean
    rutaestacion?: rutaestacionUpdateManyWithoutEstacionesNestedInput
    EstacionFin?: tramorutaUpdateManyWithoutEstacionFinNestedInput
    EstacionInicio?: tramorutaUpdateManyWithoutEstacionInicioNestedInput
    trenrutaDestino?: trenrutaUpdateManyWithoutDestinoPersonalizadoNestedInput
  }

  export type estacionesUncheckedUpdateInput = {
    idEstacion?: IntFieldUpdateOperationsInput | number
    NombreEstacion?: StringFieldUpdateOperationsInput | string
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Accesible?: BoolFieldUpdateOperationsInput | boolean
    rutaestacion?: rutaestacionUncheckedUpdateManyWithoutEstacionesNestedInput
    EstacionFin?: tramorutaUncheckedUpdateManyWithoutEstacionFinNestedInput
    EstacionInicio?: tramorutaUncheckedUpdateManyWithoutEstacionInicioNestedInput
    trenrutaDestino?: trenrutaUncheckedUpdateManyWithoutDestinoPersonalizadoNestedInput
  }

  export type estacionesCreateManyInput = {
    idEstacion?: number
    NombreEstacion: string
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    Accesible?: boolean
  }

  export type estacionesUpdateManyMutationInput = {
    NombreEstacion?: StringFieldUpdateOperationsInput | string
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Accesible?: BoolFieldUpdateOperationsInput | boolean
  }

  export type estacionesUncheckedUpdateManyInput = {
    idEstacion?: IntFieldUpdateOperationsInput | number
    NombreEstacion?: StringFieldUpdateOperationsInput | string
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Accesible?: BoolFieldUpdateOperationsInput | boolean
  }

  export type eventosCreateInput = {
    tipo: string
    descripcion?: string | null
    fechainicio: Date | string
    fechafin?: Date | string | null
    severidad?: number
    factorRetraso?: Decimal | DecimalJsLike | number | string | null
    eventotramo?: eventotramoCreateNestedManyWithoutEventosInput
  }

  export type eventosUncheckedCreateInput = {
    idEventos?: number
    tipo: string
    descripcion?: string | null
    fechainicio: Date | string
    fechafin?: Date | string | null
    severidad?: number
    factorRetraso?: Decimal | DecimalJsLike | number | string | null
    eventotramo?: eventotramoUncheckedCreateNestedManyWithoutEventosInput
  }

  export type eventosUpdateInput = {
    tipo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    severidad?: IntFieldUpdateOperationsInput | number
    factorRetraso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    eventotramo?: eventotramoUpdateManyWithoutEventosNestedInput
  }

  export type eventosUncheckedUpdateInput = {
    idEventos?: IntFieldUpdateOperationsInput | number
    tipo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    severidad?: IntFieldUpdateOperationsInput | number
    factorRetraso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    eventotramo?: eventotramoUncheckedUpdateManyWithoutEventosNestedInput
  }

  export type eventosCreateManyInput = {
    idEventos?: number
    tipo: string
    descripcion?: string | null
    fechainicio: Date | string
    fechafin?: Date | string | null
    severidad?: number
    factorRetraso?: Decimal | DecimalJsLike | number | string | null
  }

  export type eventosUpdateManyMutationInput = {
    tipo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    severidad?: IntFieldUpdateOperationsInput | number
    factorRetraso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type eventosUncheckedUpdateManyInput = {
    idEventos?: IntFieldUpdateOperationsInput | number
    tipo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    severidad?: IntFieldUpdateOperationsInput | number
    factorRetraso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type eventotramoCreateInput = {
    bloqueaPaso?: boolean
    eventos: eventosCreateNestedOneWithoutEventotramoInput
    tramoruta: tramorutaCreateNestedOneWithoutEventotramoInput
  }

  export type eventotramoUncheckedCreateInput = {
    idEventoTramo?: number
    idEvento: number
    idTramo: number
    bloqueaPaso?: boolean
  }

  export type eventotramoUpdateInput = {
    bloqueaPaso?: BoolFieldUpdateOperationsInput | boolean
    eventos?: eventosUpdateOneRequiredWithoutEventotramoNestedInput
    tramoruta?: tramorutaUpdateOneRequiredWithoutEventotramoNestedInput
  }

  export type eventotramoUncheckedUpdateInput = {
    idEventoTramo?: IntFieldUpdateOperationsInput | number
    idEvento?: IntFieldUpdateOperationsInput | number
    idTramo?: IntFieldUpdateOperationsInput | number
    bloqueaPaso?: BoolFieldUpdateOperationsInput | boolean
  }

  export type eventotramoCreateManyInput = {
    idEventoTramo?: number
    idEvento: number
    idTramo: number
    bloqueaPaso?: boolean
  }

  export type eventotramoUpdateManyMutationInput = {
    bloqueaPaso?: BoolFieldUpdateOperationsInput | boolean
  }

  export type eventotramoUncheckedUpdateManyInput = {
    idEventoTramo?: IntFieldUpdateOperationsInput | number
    idEvento?: IntFieldUpdateOperationsInput | number
    idTramo?: IntFieldUpdateOperationsInput | number
    bloqueaPaso?: BoolFieldUpdateOperationsInput | boolean
  }

  export type posiciontrenCreateInput = {
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    TimeStamp: Date | string
    motivo?: string | null
    trenes: trenesCreateNestedOneWithoutPosiciontrenInput
  }

  export type posiciontrenUncheckedCreateInput = {
    idPosicion?: number
    idTren: number
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    TimeStamp: Date | string
    motivo?: string | null
  }

  export type posiciontrenUpdateInput = {
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    TimeStamp?: DateTimeFieldUpdateOperationsInput | Date | string
    motivo?: NullableStringFieldUpdateOperationsInput | string | null
    trenes?: trenesUpdateOneRequiredWithoutPosiciontrenNestedInput
  }

  export type posiciontrenUncheckedUpdateInput = {
    idPosicion?: IntFieldUpdateOperationsInput | number
    idTren?: IntFieldUpdateOperationsInput | number
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    TimeStamp?: DateTimeFieldUpdateOperationsInput | Date | string
    motivo?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type posiciontrenCreateManyInput = {
    idPosicion?: number
    idTren: number
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    TimeStamp: Date | string
    motivo?: string | null
  }

  export type posiciontrenUpdateManyMutationInput = {
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    TimeStamp?: DateTimeFieldUpdateOperationsInput | Date | string
    motivo?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type posiciontrenUncheckedUpdateManyInput = {
    idPosicion?: IntFieldUpdateOperationsInput | number
    idTren?: IntFieldUpdateOperationsInput | number
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    TimeStamp?: DateTimeFieldUpdateOperationsInput | Date | string
    motivo?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type posiciontren_actualCreateInput = {
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    progreso: number
    estacionActualId: number
    siguienteEstacionId?: number | null
    updatedAt?: Date | string
    trenes: trenesCreateNestedOneWithoutPosiciontren_actualInput
  }

  export type posiciontren_actualUncheckedCreateInput = {
    idTren: number
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    progreso: number
    estacionActualId: number
    siguienteEstacionId?: number | null
    updatedAt?: Date | string
  }

  export type posiciontren_actualUpdateInput = {
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    progreso?: FloatFieldUpdateOperationsInput | number
    estacionActualId?: IntFieldUpdateOperationsInput | number
    siguienteEstacionId?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    trenes?: trenesUpdateOneRequiredWithoutPosiciontren_actualNestedInput
  }

  export type posiciontren_actualUncheckedUpdateInput = {
    idTren?: IntFieldUpdateOperationsInput | number
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    progreso?: FloatFieldUpdateOperationsInput | number
    estacionActualId?: IntFieldUpdateOperationsInput | number
    siguienteEstacionId?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type posiciontren_actualCreateManyInput = {
    idTren: number
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    progreso: number
    estacionActualId: number
    siguienteEstacionId?: number | null
    updatedAt?: Date | string
  }

  export type posiciontren_actualUpdateManyMutationInput = {
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    progreso?: FloatFieldUpdateOperationsInput | number
    estacionActualId?: IntFieldUpdateOperationsInput | number
    siguienteEstacionId?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type posiciontren_actualUncheckedUpdateManyInput = {
    idTren?: IntFieldUpdateOperationsInput | number
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    progreso?: FloatFieldUpdateOperationsInput | number
    estacionActualId?: IntFieldUpdateOperationsInput | number
    siguienteEstacionId?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type rolesCreateInput = {
    NombreRol: string
    usuarios?: usuariosCreateNestedManyWithoutRolesInput
  }

  export type rolesUncheckedCreateInput = {
    idRoles?: number
    NombreRol: string
    usuarios?: usuariosUncheckedCreateNestedManyWithoutRolesInput
  }

  export type rolesUpdateInput = {
    NombreRol?: StringFieldUpdateOperationsInput | string
    usuarios?: usuariosUpdateManyWithoutRolesNestedInput
  }

  export type rolesUncheckedUpdateInput = {
    idRoles?: IntFieldUpdateOperationsInput | number
    NombreRol?: StringFieldUpdateOperationsInput | string
    usuarios?: usuariosUncheckedUpdateManyWithoutRolesNestedInput
  }

  export type rolesCreateManyInput = {
    idRoles?: number
    NombreRol: string
  }

  export type rolesUpdateManyMutationInput = {
    NombreRol?: StringFieldUpdateOperationsInput | string
  }

  export type rolesUncheckedUpdateManyInput = {
    idRoles?: IntFieldUpdateOperationsInput | number
    NombreRol?: StringFieldUpdateOperationsInput | string
  }

  export type rutaestacionCreateInput = {
    Orden: number
    estaciones: estacionesCreateNestedOneWithoutRutaestacionInput
    rutas: rutasCreateNestedOneWithoutRutaestacionInput
  }

  export type rutaestacionUncheckedCreateInput = {
    idRutaEstacion?: number
    idRuta: number
    idEstacion: number
    Orden: number
  }

  export type rutaestacionUpdateInput = {
    Orden?: IntFieldUpdateOperationsInput | number
    estaciones?: estacionesUpdateOneRequiredWithoutRutaestacionNestedInput
    rutas?: rutasUpdateOneRequiredWithoutRutaestacionNestedInput
  }

  export type rutaestacionUncheckedUpdateInput = {
    idRutaEstacion?: IntFieldUpdateOperationsInput | number
    idRuta?: IntFieldUpdateOperationsInput | number
    idEstacion?: IntFieldUpdateOperationsInput | number
    Orden?: IntFieldUpdateOperationsInput | number
  }

  export type rutaestacionCreateManyInput = {
    idRutaEstacion?: number
    idRuta: number
    idEstacion: number
    Orden: number
  }

  export type rutaestacionUpdateManyMutationInput = {
    Orden?: IntFieldUpdateOperationsInput | number
  }

  export type rutaestacionUncheckedUpdateManyInput = {
    idRutaEstacion?: IntFieldUpdateOperationsInput | number
    idRuta?: IntFieldUpdateOperationsInput | number
    idEstacion?: IntFieldUpdateOperationsInput | number
    Orden?: IntFieldUpdateOperationsInput | number
  }

  export type rutasCreateInput = {
    NombreRuta: string
    rutaestacion?: rutaestacionCreateNestedManyWithoutRutasInput
    tramoruta?: tramorutaCreateNestedManyWithoutRutasInput
    trenruta?: trenrutaCreateNestedManyWithoutRutasInput
  }

  export type rutasUncheckedCreateInput = {
    idRutas?: number
    NombreRuta: string
    rutaestacion?: rutaestacionUncheckedCreateNestedManyWithoutRutasInput
    tramoruta?: tramorutaUncheckedCreateNestedManyWithoutRutasInput
    trenruta?: trenrutaUncheckedCreateNestedManyWithoutRutasInput
  }

  export type rutasUpdateInput = {
    NombreRuta?: StringFieldUpdateOperationsInput | string
    rutaestacion?: rutaestacionUpdateManyWithoutRutasNestedInput
    tramoruta?: tramorutaUpdateManyWithoutRutasNestedInput
    trenruta?: trenrutaUpdateManyWithoutRutasNestedInput
  }

  export type rutasUncheckedUpdateInput = {
    idRutas?: IntFieldUpdateOperationsInput | number
    NombreRuta?: StringFieldUpdateOperationsInput | string
    rutaestacion?: rutaestacionUncheckedUpdateManyWithoutRutasNestedInput
    tramoruta?: tramorutaUncheckedUpdateManyWithoutRutasNestedInput
    trenruta?: trenrutaUncheckedUpdateManyWithoutRutasNestedInput
  }

  export type rutasCreateManyInput = {
    idRutas?: number
    NombreRuta: string
  }

  export type rutasUpdateManyMutationInput = {
    NombreRuta?: StringFieldUpdateOperationsInput | string
  }

  export type rutasUncheckedUpdateManyInput = {
    idRutas?: IntFieldUpdateOperationsInput | number
    NombreRuta?: StringFieldUpdateOperationsInput | string
  }

  export type tramorutaCreateInput = {
    distancia_km: Decimal | DecimalJsLike | number | string
    ordenTramo: number
    eventotramo?: eventotramoCreateNestedManyWithoutTramorutaInput
    EstacionFin: estacionesCreateNestedOneWithoutEstacionFinInput
    EstacionInicio: estacionesCreateNestedOneWithoutEstacionInicioInput
    rutas: rutasCreateNestedOneWithoutTramorutaInput
  }

  export type tramorutaUncheckedCreateInput = {
    idTramoRuta?: number
    idRuta: number
    idEstacionInicio: number
    idEstacionFin: number
    distancia_km: Decimal | DecimalJsLike | number | string
    ordenTramo: number
    eventotramo?: eventotramoUncheckedCreateNestedManyWithoutTramorutaInput
  }

  export type tramorutaUpdateInput = {
    distancia_km?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntFieldUpdateOperationsInput | number
    eventotramo?: eventotramoUpdateManyWithoutTramorutaNestedInput
    EstacionFin?: estacionesUpdateOneRequiredWithoutEstacionFinNestedInput
    EstacionInicio?: estacionesUpdateOneRequiredWithoutEstacionInicioNestedInput
    rutas?: rutasUpdateOneRequiredWithoutTramorutaNestedInput
  }

  export type tramorutaUncheckedUpdateInput = {
    idTramoRuta?: IntFieldUpdateOperationsInput | number
    idRuta?: IntFieldUpdateOperationsInput | number
    idEstacionInicio?: IntFieldUpdateOperationsInput | number
    idEstacionFin?: IntFieldUpdateOperationsInput | number
    distancia_km?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntFieldUpdateOperationsInput | number
    eventotramo?: eventotramoUncheckedUpdateManyWithoutTramorutaNestedInput
  }

  export type tramorutaCreateManyInput = {
    idTramoRuta?: number
    idRuta: number
    idEstacionInicio: number
    idEstacionFin: number
    distancia_km: Decimal | DecimalJsLike | number | string
    ordenTramo: number
  }

  export type tramorutaUpdateManyMutationInput = {
    distancia_km?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntFieldUpdateOperationsInput | number
  }

  export type tramorutaUncheckedUpdateManyInput = {
    idTramoRuta?: IntFieldUpdateOperationsInput | number
    idRuta?: IntFieldUpdateOperationsInput | number
    idEstacionInicio?: IntFieldUpdateOperationsInput | number
    idEstacionFin?: IntFieldUpdateOperationsInput | number
    distancia_km?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntFieldUpdateOperationsInput | number
  }

  export type tramo_reservaCreateInput = {
    origen: number
    destino: number
    ocupadoHasta: Date | string
  }

  export type tramo_reservaUncheckedCreateInput = {
    origen: number
    destino: number
    ocupadoHasta: Date | string
  }

  export type tramo_reservaUpdateInput = {
    origen?: IntFieldUpdateOperationsInput | number
    destino?: IntFieldUpdateOperationsInput | number
    ocupadoHasta?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type tramo_reservaUncheckedUpdateInput = {
    origen?: IntFieldUpdateOperationsInput | number
    destino?: IntFieldUpdateOperationsInput | number
    ocupadoHasta?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type tramo_reservaCreateManyInput = {
    origen: number
    destino: number
    ocupadoHasta: Date | string
  }

  export type tramo_reservaUpdateManyMutationInput = {
    origen?: IntFieldUpdateOperationsInput | number
    destino?: IntFieldUpdateOperationsInput | number
    ocupadoHasta?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type tramo_reservaUncheckedUpdateManyInput = {
    origen?: IntFieldUpdateOperationsInput | number
    destino?: IntFieldUpdateOperationsInput | number
    ocupadoHasta?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type trenesCreateInput = {
    Nombre: string
    VelocidadKmh?: number
    Estado?: string
    Avanzando?: boolean
    posiciontren?: posiciontrenCreateNestedManyWithoutTrenesInput
    posiciontren_actual?: posiciontren_actualCreateNestedOneWithoutTrenesInput
    trenruta?: trenrutaCreateNestedManyWithoutTrenesInput
  }

  export type trenesUncheckedCreateInput = {
    idTren?: number
    Nombre: string
    VelocidadKmh?: number
    Estado?: string
    Avanzando?: boolean
    posiciontren?: posiciontrenUncheckedCreateNestedManyWithoutTrenesInput
    posiciontren_actual?: posiciontren_actualUncheckedCreateNestedOneWithoutTrenesInput
    trenruta?: trenrutaUncheckedCreateNestedManyWithoutTrenesInput
  }

  export type trenesUpdateInput = {
    Nombre?: StringFieldUpdateOperationsInput | string
    VelocidadKmh?: IntFieldUpdateOperationsInput | number
    Estado?: StringFieldUpdateOperationsInput | string
    Avanzando?: BoolFieldUpdateOperationsInput | boolean
    posiciontren?: posiciontrenUpdateManyWithoutTrenesNestedInput
    posiciontren_actual?: posiciontren_actualUpdateOneWithoutTrenesNestedInput
    trenruta?: trenrutaUpdateManyWithoutTrenesNestedInput
  }

  export type trenesUncheckedUpdateInput = {
    idTren?: IntFieldUpdateOperationsInput | number
    Nombre?: StringFieldUpdateOperationsInput | string
    VelocidadKmh?: IntFieldUpdateOperationsInput | number
    Estado?: StringFieldUpdateOperationsInput | string
    Avanzando?: BoolFieldUpdateOperationsInput | boolean
    posiciontren?: posiciontrenUncheckedUpdateManyWithoutTrenesNestedInput
    posiciontren_actual?: posiciontren_actualUncheckedUpdateOneWithoutTrenesNestedInput
    trenruta?: trenrutaUncheckedUpdateManyWithoutTrenesNestedInput
  }

  export type trenesCreateManyInput = {
    idTren?: number
    Nombre: string
    VelocidadKmh?: number
    Estado?: string
    Avanzando?: boolean
  }

  export type trenesUpdateManyMutationInput = {
    Nombre?: StringFieldUpdateOperationsInput | string
    VelocidadKmh?: IntFieldUpdateOperationsInput | number
    Estado?: StringFieldUpdateOperationsInput | string
    Avanzando?: BoolFieldUpdateOperationsInput | boolean
  }

  export type trenesUncheckedUpdateManyInput = {
    idTren?: IntFieldUpdateOperationsInput | number
    Nombre?: StringFieldUpdateOperationsInput | string
    VelocidadKmh?: IntFieldUpdateOperationsInput | number
    Estado?: StringFieldUpdateOperationsInput | string
    Avanzando?: BoolFieldUpdateOperationsInput | boolean
  }

  export type trenrutaCreateInput = {
    fechainicio: Date | string
    fechafin?: Date | string | null
    sentidoInverso?: boolean
    rutas?: rutasCreateNestedOneWithoutTrenrutaInput
    trenes: trenesCreateNestedOneWithoutTrenrutaInput
    destinoPersonalizado?: estacionesCreateNestedOneWithoutTrenrutaDestinoInput
  }

  export type trenrutaUncheckedCreateInput = {
    idTrenRuta?: number
    idTren: number
    idRuta?: number | null
    fechainicio: Date | string
    fechafin?: Date | string | null
    sentidoInverso?: boolean
    destinoPersonalizadoId?: number | null
  }

  export type trenrutaUpdateInput = {
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentidoInverso?: BoolFieldUpdateOperationsInput | boolean
    rutas?: rutasUpdateOneWithoutTrenrutaNestedInput
    trenes?: trenesUpdateOneRequiredWithoutTrenrutaNestedInput
    destinoPersonalizado?: estacionesUpdateOneWithoutTrenrutaDestinoNestedInput
  }

  export type trenrutaUncheckedUpdateInput = {
    idTrenRuta?: IntFieldUpdateOperationsInput | number
    idTren?: IntFieldUpdateOperationsInput | number
    idRuta?: NullableIntFieldUpdateOperationsInput | number | null
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentidoInverso?: BoolFieldUpdateOperationsInput | boolean
    destinoPersonalizadoId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type trenrutaCreateManyInput = {
    idTrenRuta?: number
    idTren: number
    idRuta?: number | null
    fechainicio: Date | string
    fechafin?: Date | string | null
    sentidoInverso?: boolean
    destinoPersonalizadoId?: number | null
  }

  export type trenrutaUpdateManyMutationInput = {
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentidoInverso?: BoolFieldUpdateOperationsInput | boolean
  }

  export type trenrutaUncheckedUpdateManyInput = {
    idTrenRuta?: IntFieldUpdateOperationsInput | number
    idTren?: IntFieldUpdateOperationsInput | number
    idRuta?: NullableIntFieldUpdateOperationsInput | number | null
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentidoInverso?: BoolFieldUpdateOperationsInput | boolean
    destinoPersonalizadoId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type usuariosCreateInput = {
    nombre: string
    email: string
    passwordHash: string
    activo?: boolean
    roles: rolesCreateNestedOneWithoutUsuariosInput
  }

  export type usuariosUncheckedCreateInput = {
    idUsuarios?: number
    nombre: string
    email: string
    passwordHash: string
    idRol: number
    activo?: boolean
  }

  export type usuariosUpdateInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
    roles?: rolesUpdateOneRequiredWithoutUsuariosNestedInput
  }

  export type usuariosUncheckedUpdateInput = {
    idUsuarios?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    idRol?: IntFieldUpdateOperationsInput | number
    activo?: BoolFieldUpdateOperationsInput | boolean
  }

  export type usuariosCreateManyInput = {
    idUsuarios?: number
    nombre: string
    email: string
    passwordHash: string
    idRol: number
    activo?: boolean
  }

  export type usuariosUpdateManyMutationInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
  }

  export type usuariosUncheckedUpdateManyInput = {
    idUsuarios?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    idRol?: IntFieldUpdateOperationsInput | number
    activo?: BoolFieldUpdateOperationsInput | boolean
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type RutaestacionListRelationFilter = {
    every?: rutaestacionWhereInput
    some?: rutaestacionWhereInput
    none?: rutaestacionWhereInput
  }

  export type TramorutaListRelationFilter = {
    every?: tramorutaWhereInput
    some?: tramorutaWhereInput
    none?: tramorutaWhereInput
  }

  export type TrenrutaListRelationFilter = {
    every?: trenrutaWhereInput
    some?: trenrutaWhereInput
    none?: trenrutaWhereInput
  }

  export type rutaestacionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type tramorutaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type trenrutaOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type estacionesOrderByRelevanceInput = {
    fields: estacionesOrderByRelevanceFieldEnum | estacionesOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type estacionesCountOrderByAggregateInput = {
    idEstacion?: SortOrder
    NombreEstacion?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
    Accesible?: SortOrder
  }

  export type estacionesAvgOrderByAggregateInput = {
    idEstacion?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
  }

  export type estacionesMaxOrderByAggregateInput = {
    idEstacion?: SortOrder
    NombreEstacion?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
    Accesible?: SortOrder
  }

  export type estacionesMinOrderByAggregateInput = {
    idEstacion?: SortOrder
    NombreEstacion?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
    Accesible?: SortOrder
  }

  export type estacionesSumOrderByAggregateInput = {
    idEstacion?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type EventotramoListRelationFilter = {
    every?: eventotramoWhereInput
    some?: eventotramoWhereInput
    none?: eventotramoWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type eventotramoOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type eventosOrderByRelevanceInput = {
    fields: eventosOrderByRelevanceFieldEnum | eventosOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type eventosCountOrderByAggregateInput = {
    idEventos?: SortOrder
    tipo?: SortOrder
    descripcion?: SortOrder
    fechainicio?: SortOrder
    fechafin?: SortOrder
    severidad?: SortOrder
    factorRetraso?: SortOrder
  }

  export type eventosAvgOrderByAggregateInput = {
    idEventos?: SortOrder
    severidad?: SortOrder
    factorRetraso?: SortOrder
  }

  export type eventosMaxOrderByAggregateInput = {
    idEventos?: SortOrder
    tipo?: SortOrder
    descripcion?: SortOrder
    fechainicio?: SortOrder
    fechafin?: SortOrder
    severidad?: SortOrder
    factorRetraso?: SortOrder
  }

  export type eventosMinOrderByAggregateInput = {
    idEventos?: SortOrder
    tipo?: SortOrder
    descripcion?: SortOrder
    fechainicio?: SortOrder
    fechafin?: SortOrder
    severidad?: SortOrder
    factorRetraso?: SortOrder
  }

  export type eventosSumOrderByAggregateInput = {
    idEventos?: SortOrder
    severidad?: SortOrder
    factorRetraso?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type EventosScalarRelationFilter = {
    is?: eventosWhereInput
    isNot?: eventosWhereInput
  }

  export type TramorutaScalarRelationFilter = {
    is?: tramorutaWhereInput
    isNot?: tramorutaWhereInput
  }

  export type eventotramoCountOrderByAggregateInput = {
    idEventoTramo?: SortOrder
    idEvento?: SortOrder
    idTramo?: SortOrder
    bloqueaPaso?: SortOrder
  }

  export type eventotramoAvgOrderByAggregateInput = {
    idEventoTramo?: SortOrder
    idEvento?: SortOrder
    idTramo?: SortOrder
  }

  export type eventotramoMaxOrderByAggregateInput = {
    idEventoTramo?: SortOrder
    idEvento?: SortOrder
    idTramo?: SortOrder
    bloqueaPaso?: SortOrder
  }

  export type eventotramoMinOrderByAggregateInput = {
    idEventoTramo?: SortOrder
    idEvento?: SortOrder
    idTramo?: SortOrder
    bloqueaPaso?: SortOrder
  }

  export type eventotramoSumOrderByAggregateInput = {
    idEventoTramo?: SortOrder
    idEvento?: SortOrder
    idTramo?: SortOrder
  }

  export type TrenesScalarRelationFilter = {
    is?: trenesWhereInput
    isNot?: trenesWhereInput
  }

  export type posiciontrenOrderByRelevanceInput = {
    fields: posiciontrenOrderByRelevanceFieldEnum | posiciontrenOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type posiciontrenCountOrderByAggregateInput = {
    idPosicion?: SortOrder
    idTren?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
    TimeStamp?: SortOrder
    motivo?: SortOrder
  }

  export type posiciontrenAvgOrderByAggregateInput = {
    idPosicion?: SortOrder
    idTren?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
  }

  export type posiciontrenMaxOrderByAggregateInput = {
    idPosicion?: SortOrder
    idTren?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
    TimeStamp?: SortOrder
    motivo?: SortOrder
  }

  export type posiciontrenMinOrderByAggregateInput = {
    idPosicion?: SortOrder
    idTren?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
    TimeStamp?: SortOrder
    motivo?: SortOrder
  }

  export type posiciontrenSumOrderByAggregateInput = {
    idPosicion?: SortOrder
    idTren?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type posiciontren_actualCountOrderByAggregateInput = {
    idTren?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
    progreso?: SortOrder
    estacionActualId?: SortOrder
    siguienteEstacionId?: SortOrder
    updatedAt?: SortOrder
  }

  export type posiciontren_actualAvgOrderByAggregateInput = {
    idTren?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
    progreso?: SortOrder
    estacionActualId?: SortOrder
    siguienteEstacionId?: SortOrder
  }

  export type posiciontren_actualMaxOrderByAggregateInput = {
    idTren?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
    progreso?: SortOrder
    estacionActualId?: SortOrder
    siguienteEstacionId?: SortOrder
    updatedAt?: SortOrder
  }

  export type posiciontren_actualMinOrderByAggregateInput = {
    idTren?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
    progreso?: SortOrder
    estacionActualId?: SortOrder
    siguienteEstacionId?: SortOrder
    updatedAt?: SortOrder
  }

  export type posiciontren_actualSumOrderByAggregateInput = {
    idTren?: SortOrder
    lat?: SortOrder
    lon?: SortOrder
    progreso?: SortOrder
    estacionActualId?: SortOrder
    siguienteEstacionId?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type UsuariosListRelationFilter = {
    every?: usuariosWhereInput
    some?: usuariosWhereInput
    none?: usuariosWhereInput
  }

  export type usuariosOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type rolesOrderByRelevanceInput = {
    fields: rolesOrderByRelevanceFieldEnum | rolesOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type rolesCountOrderByAggregateInput = {
    idRoles?: SortOrder
    NombreRol?: SortOrder
  }

  export type rolesAvgOrderByAggregateInput = {
    idRoles?: SortOrder
  }

  export type rolesMaxOrderByAggregateInput = {
    idRoles?: SortOrder
    NombreRol?: SortOrder
  }

  export type rolesMinOrderByAggregateInput = {
    idRoles?: SortOrder
    NombreRol?: SortOrder
  }

  export type rolesSumOrderByAggregateInput = {
    idRoles?: SortOrder
  }

  export type EstacionesScalarRelationFilter = {
    is?: estacionesWhereInput
    isNot?: estacionesWhereInput
  }

  export type RutasScalarRelationFilter = {
    is?: rutasWhereInput
    isNot?: rutasWhereInput
  }

  export type rutaestacionIdRutaIdEstacionCompoundUniqueInput = {
    idRuta: number
    idEstacion: number
  }

  export type rutaestacionIdRutaOrdenCompoundUniqueInput = {
    idRuta: number
    Orden: number
  }

  export type rutaestacionCountOrderByAggregateInput = {
    idRutaEstacion?: SortOrder
    idRuta?: SortOrder
    idEstacion?: SortOrder
    Orden?: SortOrder
  }

  export type rutaestacionAvgOrderByAggregateInput = {
    idRutaEstacion?: SortOrder
    idRuta?: SortOrder
    idEstacion?: SortOrder
    Orden?: SortOrder
  }

  export type rutaestacionMaxOrderByAggregateInput = {
    idRutaEstacion?: SortOrder
    idRuta?: SortOrder
    idEstacion?: SortOrder
    Orden?: SortOrder
  }

  export type rutaestacionMinOrderByAggregateInput = {
    idRutaEstacion?: SortOrder
    idRuta?: SortOrder
    idEstacion?: SortOrder
    Orden?: SortOrder
  }

  export type rutaestacionSumOrderByAggregateInput = {
    idRutaEstacion?: SortOrder
    idRuta?: SortOrder
    idEstacion?: SortOrder
    Orden?: SortOrder
  }

  export type rutasOrderByRelevanceInput = {
    fields: rutasOrderByRelevanceFieldEnum | rutasOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type rutasCountOrderByAggregateInput = {
    idRutas?: SortOrder
    NombreRuta?: SortOrder
  }

  export type rutasAvgOrderByAggregateInput = {
    idRutas?: SortOrder
  }

  export type rutasMaxOrderByAggregateInput = {
    idRutas?: SortOrder
    NombreRuta?: SortOrder
  }

  export type rutasMinOrderByAggregateInput = {
    idRutas?: SortOrder
    NombreRuta?: SortOrder
  }

  export type rutasSumOrderByAggregateInput = {
    idRutas?: SortOrder
  }

  export type tramorutaIdRutaOrdenTramoCompoundUniqueInput = {
    idRuta: number
    ordenTramo: number
  }

  export type tramorutaCountOrderByAggregateInput = {
    idTramoRuta?: SortOrder
    idRuta?: SortOrder
    idEstacionInicio?: SortOrder
    idEstacionFin?: SortOrder
    distancia_km?: SortOrder
    ordenTramo?: SortOrder
  }

  export type tramorutaAvgOrderByAggregateInput = {
    idTramoRuta?: SortOrder
    idRuta?: SortOrder
    idEstacionInicio?: SortOrder
    idEstacionFin?: SortOrder
    distancia_km?: SortOrder
    ordenTramo?: SortOrder
  }

  export type tramorutaMaxOrderByAggregateInput = {
    idTramoRuta?: SortOrder
    idRuta?: SortOrder
    idEstacionInicio?: SortOrder
    idEstacionFin?: SortOrder
    distancia_km?: SortOrder
    ordenTramo?: SortOrder
  }

  export type tramorutaMinOrderByAggregateInput = {
    idTramoRuta?: SortOrder
    idRuta?: SortOrder
    idEstacionInicio?: SortOrder
    idEstacionFin?: SortOrder
    distancia_km?: SortOrder
    ordenTramo?: SortOrder
  }

  export type tramorutaSumOrderByAggregateInput = {
    idTramoRuta?: SortOrder
    idRuta?: SortOrder
    idEstacionInicio?: SortOrder
    idEstacionFin?: SortOrder
    distancia_km?: SortOrder
    ordenTramo?: SortOrder
  }

  export type tramo_reservaOrigenDestinoCompoundUniqueInput = {
    origen: number
    destino: number
  }

  export type tramo_reservaCountOrderByAggregateInput = {
    origen?: SortOrder
    destino?: SortOrder
    ocupadoHasta?: SortOrder
  }

  export type tramo_reservaAvgOrderByAggregateInput = {
    origen?: SortOrder
    destino?: SortOrder
  }

  export type tramo_reservaMaxOrderByAggregateInput = {
    origen?: SortOrder
    destino?: SortOrder
    ocupadoHasta?: SortOrder
  }

  export type tramo_reservaMinOrderByAggregateInput = {
    origen?: SortOrder
    destino?: SortOrder
    ocupadoHasta?: SortOrder
  }

  export type tramo_reservaSumOrderByAggregateInput = {
    origen?: SortOrder
    destino?: SortOrder
  }

  export type PosiciontrenListRelationFilter = {
    every?: posiciontrenWhereInput
    some?: posiciontrenWhereInput
    none?: posiciontrenWhereInput
  }

  export type Posiciontren_actualNullableScalarRelationFilter = {
    is?: posiciontren_actualWhereInput | null
    isNot?: posiciontren_actualWhereInput | null
  }

  export type posiciontrenOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type trenesOrderByRelevanceInput = {
    fields: trenesOrderByRelevanceFieldEnum | trenesOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type trenesCountOrderByAggregateInput = {
    idTren?: SortOrder
    Nombre?: SortOrder
    VelocidadKmh?: SortOrder
    Estado?: SortOrder
    Avanzando?: SortOrder
  }

  export type trenesAvgOrderByAggregateInput = {
    idTren?: SortOrder
    VelocidadKmh?: SortOrder
  }

  export type trenesMaxOrderByAggregateInput = {
    idTren?: SortOrder
    Nombre?: SortOrder
    VelocidadKmh?: SortOrder
    Estado?: SortOrder
    Avanzando?: SortOrder
  }

  export type trenesMinOrderByAggregateInput = {
    idTren?: SortOrder
    Nombre?: SortOrder
    VelocidadKmh?: SortOrder
    Estado?: SortOrder
    Avanzando?: SortOrder
  }

  export type trenesSumOrderByAggregateInput = {
    idTren?: SortOrder
    VelocidadKmh?: SortOrder
  }

  export type RutasNullableScalarRelationFilter = {
    is?: rutasWhereInput | null
    isNot?: rutasWhereInput | null
  }

  export type EstacionesNullableScalarRelationFilter = {
    is?: estacionesWhereInput | null
    isNot?: estacionesWhereInput | null
  }

  export type trenrutaCountOrderByAggregateInput = {
    idTrenRuta?: SortOrder
    idTren?: SortOrder
    idRuta?: SortOrder
    fechainicio?: SortOrder
    fechafin?: SortOrder
    sentidoInverso?: SortOrder
    destinoPersonalizadoId?: SortOrder
  }

  export type trenrutaAvgOrderByAggregateInput = {
    idTrenRuta?: SortOrder
    idTren?: SortOrder
    idRuta?: SortOrder
    destinoPersonalizadoId?: SortOrder
  }

  export type trenrutaMaxOrderByAggregateInput = {
    idTrenRuta?: SortOrder
    idTren?: SortOrder
    idRuta?: SortOrder
    fechainicio?: SortOrder
    fechafin?: SortOrder
    sentidoInverso?: SortOrder
    destinoPersonalizadoId?: SortOrder
  }

  export type trenrutaMinOrderByAggregateInput = {
    idTrenRuta?: SortOrder
    idTren?: SortOrder
    idRuta?: SortOrder
    fechainicio?: SortOrder
    fechafin?: SortOrder
    sentidoInverso?: SortOrder
    destinoPersonalizadoId?: SortOrder
  }

  export type trenrutaSumOrderByAggregateInput = {
    idTrenRuta?: SortOrder
    idTren?: SortOrder
    idRuta?: SortOrder
    destinoPersonalizadoId?: SortOrder
  }

  export type RolesScalarRelationFilter = {
    is?: rolesWhereInput
    isNot?: rolesWhereInput
  }

  export type usuariosOrderByRelevanceInput = {
    fields: usuariosOrderByRelevanceFieldEnum | usuariosOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type usuariosCountOrderByAggregateInput = {
    idUsuarios?: SortOrder
    nombre?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    idRol?: SortOrder
    activo?: SortOrder
  }

  export type usuariosAvgOrderByAggregateInput = {
    idUsuarios?: SortOrder
    idRol?: SortOrder
  }

  export type usuariosMaxOrderByAggregateInput = {
    idUsuarios?: SortOrder
    nombre?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    idRol?: SortOrder
    activo?: SortOrder
  }

  export type usuariosMinOrderByAggregateInput = {
    idUsuarios?: SortOrder
    nombre?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    idRol?: SortOrder
    activo?: SortOrder
  }

  export type usuariosSumOrderByAggregateInput = {
    idUsuarios?: SortOrder
    idRol?: SortOrder
  }

  export type rutaestacionCreateNestedManyWithoutEstacionesInput = {
    create?: XOR<rutaestacionCreateWithoutEstacionesInput, rutaestacionUncheckedCreateWithoutEstacionesInput> | rutaestacionCreateWithoutEstacionesInput[] | rutaestacionUncheckedCreateWithoutEstacionesInput[]
    connectOrCreate?: rutaestacionCreateOrConnectWithoutEstacionesInput | rutaestacionCreateOrConnectWithoutEstacionesInput[]
    createMany?: rutaestacionCreateManyEstacionesInputEnvelope
    connect?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
  }

  export type tramorutaCreateNestedManyWithoutEstacionFinInput = {
    create?: XOR<tramorutaCreateWithoutEstacionFinInput, tramorutaUncheckedCreateWithoutEstacionFinInput> | tramorutaCreateWithoutEstacionFinInput[] | tramorutaUncheckedCreateWithoutEstacionFinInput[]
    connectOrCreate?: tramorutaCreateOrConnectWithoutEstacionFinInput | tramorutaCreateOrConnectWithoutEstacionFinInput[]
    createMany?: tramorutaCreateManyEstacionFinInputEnvelope
    connect?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
  }

  export type tramorutaCreateNestedManyWithoutEstacionInicioInput = {
    create?: XOR<tramorutaCreateWithoutEstacionInicioInput, tramorutaUncheckedCreateWithoutEstacionInicioInput> | tramorutaCreateWithoutEstacionInicioInput[] | tramorutaUncheckedCreateWithoutEstacionInicioInput[]
    connectOrCreate?: tramorutaCreateOrConnectWithoutEstacionInicioInput | tramorutaCreateOrConnectWithoutEstacionInicioInput[]
    createMany?: tramorutaCreateManyEstacionInicioInputEnvelope
    connect?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
  }

  export type trenrutaCreateNestedManyWithoutDestinoPersonalizadoInput = {
    create?: XOR<trenrutaCreateWithoutDestinoPersonalizadoInput, trenrutaUncheckedCreateWithoutDestinoPersonalizadoInput> | trenrutaCreateWithoutDestinoPersonalizadoInput[] | trenrutaUncheckedCreateWithoutDestinoPersonalizadoInput[]
    connectOrCreate?: trenrutaCreateOrConnectWithoutDestinoPersonalizadoInput | trenrutaCreateOrConnectWithoutDestinoPersonalizadoInput[]
    createMany?: trenrutaCreateManyDestinoPersonalizadoInputEnvelope
    connect?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
  }

  export type rutaestacionUncheckedCreateNestedManyWithoutEstacionesInput = {
    create?: XOR<rutaestacionCreateWithoutEstacionesInput, rutaestacionUncheckedCreateWithoutEstacionesInput> | rutaestacionCreateWithoutEstacionesInput[] | rutaestacionUncheckedCreateWithoutEstacionesInput[]
    connectOrCreate?: rutaestacionCreateOrConnectWithoutEstacionesInput | rutaestacionCreateOrConnectWithoutEstacionesInput[]
    createMany?: rutaestacionCreateManyEstacionesInputEnvelope
    connect?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
  }

  export type tramorutaUncheckedCreateNestedManyWithoutEstacionFinInput = {
    create?: XOR<tramorutaCreateWithoutEstacionFinInput, tramorutaUncheckedCreateWithoutEstacionFinInput> | tramorutaCreateWithoutEstacionFinInput[] | tramorutaUncheckedCreateWithoutEstacionFinInput[]
    connectOrCreate?: tramorutaCreateOrConnectWithoutEstacionFinInput | tramorutaCreateOrConnectWithoutEstacionFinInput[]
    createMany?: tramorutaCreateManyEstacionFinInputEnvelope
    connect?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
  }

  export type tramorutaUncheckedCreateNestedManyWithoutEstacionInicioInput = {
    create?: XOR<tramorutaCreateWithoutEstacionInicioInput, tramorutaUncheckedCreateWithoutEstacionInicioInput> | tramorutaCreateWithoutEstacionInicioInput[] | tramorutaUncheckedCreateWithoutEstacionInicioInput[]
    connectOrCreate?: tramorutaCreateOrConnectWithoutEstacionInicioInput | tramorutaCreateOrConnectWithoutEstacionInicioInput[]
    createMany?: tramorutaCreateManyEstacionInicioInputEnvelope
    connect?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
  }

  export type trenrutaUncheckedCreateNestedManyWithoutDestinoPersonalizadoInput = {
    create?: XOR<trenrutaCreateWithoutDestinoPersonalizadoInput, trenrutaUncheckedCreateWithoutDestinoPersonalizadoInput> | trenrutaCreateWithoutDestinoPersonalizadoInput[] | trenrutaUncheckedCreateWithoutDestinoPersonalizadoInput[]
    connectOrCreate?: trenrutaCreateOrConnectWithoutDestinoPersonalizadoInput | trenrutaCreateOrConnectWithoutDestinoPersonalizadoInput[]
    createMany?: trenrutaCreateManyDestinoPersonalizadoInputEnvelope
    connect?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type rutaestacionUpdateManyWithoutEstacionesNestedInput = {
    create?: XOR<rutaestacionCreateWithoutEstacionesInput, rutaestacionUncheckedCreateWithoutEstacionesInput> | rutaestacionCreateWithoutEstacionesInput[] | rutaestacionUncheckedCreateWithoutEstacionesInput[]
    connectOrCreate?: rutaestacionCreateOrConnectWithoutEstacionesInput | rutaestacionCreateOrConnectWithoutEstacionesInput[]
    upsert?: rutaestacionUpsertWithWhereUniqueWithoutEstacionesInput | rutaestacionUpsertWithWhereUniqueWithoutEstacionesInput[]
    createMany?: rutaestacionCreateManyEstacionesInputEnvelope
    set?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
    disconnect?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
    delete?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
    connect?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
    update?: rutaestacionUpdateWithWhereUniqueWithoutEstacionesInput | rutaestacionUpdateWithWhereUniqueWithoutEstacionesInput[]
    updateMany?: rutaestacionUpdateManyWithWhereWithoutEstacionesInput | rutaestacionUpdateManyWithWhereWithoutEstacionesInput[]
    deleteMany?: rutaestacionScalarWhereInput | rutaestacionScalarWhereInput[]
  }

  export type tramorutaUpdateManyWithoutEstacionFinNestedInput = {
    create?: XOR<tramorutaCreateWithoutEstacionFinInput, tramorutaUncheckedCreateWithoutEstacionFinInput> | tramorutaCreateWithoutEstacionFinInput[] | tramorutaUncheckedCreateWithoutEstacionFinInput[]
    connectOrCreate?: tramorutaCreateOrConnectWithoutEstacionFinInput | tramorutaCreateOrConnectWithoutEstacionFinInput[]
    upsert?: tramorutaUpsertWithWhereUniqueWithoutEstacionFinInput | tramorutaUpsertWithWhereUniqueWithoutEstacionFinInput[]
    createMany?: tramorutaCreateManyEstacionFinInputEnvelope
    set?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    disconnect?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    delete?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    connect?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    update?: tramorutaUpdateWithWhereUniqueWithoutEstacionFinInput | tramorutaUpdateWithWhereUniqueWithoutEstacionFinInput[]
    updateMany?: tramorutaUpdateManyWithWhereWithoutEstacionFinInput | tramorutaUpdateManyWithWhereWithoutEstacionFinInput[]
    deleteMany?: tramorutaScalarWhereInput | tramorutaScalarWhereInput[]
  }

  export type tramorutaUpdateManyWithoutEstacionInicioNestedInput = {
    create?: XOR<tramorutaCreateWithoutEstacionInicioInput, tramorutaUncheckedCreateWithoutEstacionInicioInput> | tramorutaCreateWithoutEstacionInicioInput[] | tramorutaUncheckedCreateWithoutEstacionInicioInput[]
    connectOrCreate?: tramorutaCreateOrConnectWithoutEstacionInicioInput | tramorutaCreateOrConnectWithoutEstacionInicioInput[]
    upsert?: tramorutaUpsertWithWhereUniqueWithoutEstacionInicioInput | tramorutaUpsertWithWhereUniqueWithoutEstacionInicioInput[]
    createMany?: tramorutaCreateManyEstacionInicioInputEnvelope
    set?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    disconnect?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    delete?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    connect?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    update?: tramorutaUpdateWithWhereUniqueWithoutEstacionInicioInput | tramorutaUpdateWithWhereUniqueWithoutEstacionInicioInput[]
    updateMany?: tramorutaUpdateManyWithWhereWithoutEstacionInicioInput | tramorutaUpdateManyWithWhereWithoutEstacionInicioInput[]
    deleteMany?: tramorutaScalarWhereInput | tramorutaScalarWhereInput[]
  }

  export type trenrutaUpdateManyWithoutDestinoPersonalizadoNestedInput = {
    create?: XOR<trenrutaCreateWithoutDestinoPersonalizadoInput, trenrutaUncheckedCreateWithoutDestinoPersonalizadoInput> | trenrutaCreateWithoutDestinoPersonalizadoInput[] | trenrutaUncheckedCreateWithoutDestinoPersonalizadoInput[]
    connectOrCreate?: trenrutaCreateOrConnectWithoutDestinoPersonalizadoInput | trenrutaCreateOrConnectWithoutDestinoPersonalizadoInput[]
    upsert?: trenrutaUpsertWithWhereUniqueWithoutDestinoPersonalizadoInput | trenrutaUpsertWithWhereUniqueWithoutDestinoPersonalizadoInput[]
    createMany?: trenrutaCreateManyDestinoPersonalizadoInputEnvelope
    set?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    disconnect?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    delete?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    connect?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    update?: trenrutaUpdateWithWhereUniqueWithoutDestinoPersonalizadoInput | trenrutaUpdateWithWhereUniqueWithoutDestinoPersonalizadoInput[]
    updateMany?: trenrutaUpdateManyWithWhereWithoutDestinoPersonalizadoInput | trenrutaUpdateManyWithWhereWithoutDestinoPersonalizadoInput[]
    deleteMany?: trenrutaScalarWhereInput | trenrutaScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type rutaestacionUncheckedUpdateManyWithoutEstacionesNestedInput = {
    create?: XOR<rutaestacionCreateWithoutEstacionesInput, rutaestacionUncheckedCreateWithoutEstacionesInput> | rutaestacionCreateWithoutEstacionesInput[] | rutaestacionUncheckedCreateWithoutEstacionesInput[]
    connectOrCreate?: rutaestacionCreateOrConnectWithoutEstacionesInput | rutaestacionCreateOrConnectWithoutEstacionesInput[]
    upsert?: rutaestacionUpsertWithWhereUniqueWithoutEstacionesInput | rutaestacionUpsertWithWhereUniqueWithoutEstacionesInput[]
    createMany?: rutaestacionCreateManyEstacionesInputEnvelope
    set?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
    disconnect?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
    delete?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
    connect?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
    update?: rutaestacionUpdateWithWhereUniqueWithoutEstacionesInput | rutaestacionUpdateWithWhereUniqueWithoutEstacionesInput[]
    updateMany?: rutaestacionUpdateManyWithWhereWithoutEstacionesInput | rutaestacionUpdateManyWithWhereWithoutEstacionesInput[]
    deleteMany?: rutaestacionScalarWhereInput | rutaestacionScalarWhereInput[]
  }

  export type tramorutaUncheckedUpdateManyWithoutEstacionFinNestedInput = {
    create?: XOR<tramorutaCreateWithoutEstacionFinInput, tramorutaUncheckedCreateWithoutEstacionFinInput> | tramorutaCreateWithoutEstacionFinInput[] | tramorutaUncheckedCreateWithoutEstacionFinInput[]
    connectOrCreate?: tramorutaCreateOrConnectWithoutEstacionFinInput | tramorutaCreateOrConnectWithoutEstacionFinInput[]
    upsert?: tramorutaUpsertWithWhereUniqueWithoutEstacionFinInput | tramorutaUpsertWithWhereUniqueWithoutEstacionFinInput[]
    createMany?: tramorutaCreateManyEstacionFinInputEnvelope
    set?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    disconnect?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    delete?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    connect?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    update?: tramorutaUpdateWithWhereUniqueWithoutEstacionFinInput | tramorutaUpdateWithWhereUniqueWithoutEstacionFinInput[]
    updateMany?: tramorutaUpdateManyWithWhereWithoutEstacionFinInput | tramorutaUpdateManyWithWhereWithoutEstacionFinInput[]
    deleteMany?: tramorutaScalarWhereInput | tramorutaScalarWhereInput[]
  }

  export type tramorutaUncheckedUpdateManyWithoutEstacionInicioNestedInput = {
    create?: XOR<tramorutaCreateWithoutEstacionInicioInput, tramorutaUncheckedCreateWithoutEstacionInicioInput> | tramorutaCreateWithoutEstacionInicioInput[] | tramorutaUncheckedCreateWithoutEstacionInicioInput[]
    connectOrCreate?: tramorutaCreateOrConnectWithoutEstacionInicioInput | tramorutaCreateOrConnectWithoutEstacionInicioInput[]
    upsert?: tramorutaUpsertWithWhereUniqueWithoutEstacionInicioInput | tramorutaUpsertWithWhereUniqueWithoutEstacionInicioInput[]
    createMany?: tramorutaCreateManyEstacionInicioInputEnvelope
    set?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    disconnect?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    delete?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    connect?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    update?: tramorutaUpdateWithWhereUniqueWithoutEstacionInicioInput | tramorutaUpdateWithWhereUniqueWithoutEstacionInicioInput[]
    updateMany?: tramorutaUpdateManyWithWhereWithoutEstacionInicioInput | tramorutaUpdateManyWithWhereWithoutEstacionInicioInput[]
    deleteMany?: tramorutaScalarWhereInput | tramorutaScalarWhereInput[]
  }

  export type trenrutaUncheckedUpdateManyWithoutDestinoPersonalizadoNestedInput = {
    create?: XOR<trenrutaCreateWithoutDestinoPersonalizadoInput, trenrutaUncheckedCreateWithoutDestinoPersonalizadoInput> | trenrutaCreateWithoutDestinoPersonalizadoInput[] | trenrutaUncheckedCreateWithoutDestinoPersonalizadoInput[]
    connectOrCreate?: trenrutaCreateOrConnectWithoutDestinoPersonalizadoInput | trenrutaCreateOrConnectWithoutDestinoPersonalizadoInput[]
    upsert?: trenrutaUpsertWithWhereUniqueWithoutDestinoPersonalizadoInput | trenrutaUpsertWithWhereUniqueWithoutDestinoPersonalizadoInput[]
    createMany?: trenrutaCreateManyDestinoPersonalizadoInputEnvelope
    set?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    disconnect?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    delete?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    connect?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    update?: trenrutaUpdateWithWhereUniqueWithoutDestinoPersonalizadoInput | trenrutaUpdateWithWhereUniqueWithoutDestinoPersonalizadoInput[]
    updateMany?: trenrutaUpdateManyWithWhereWithoutDestinoPersonalizadoInput | trenrutaUpdateManyWithWhereWithoutDestinoPersonalizadoInput[]
    deleteMany?: trenrutaScalarWhereInput | trenrutaScalarWhereInput[]
  }

  export type eventotramoCreateNestedManyWithoutEventosInput = {
    create?: XOR<eventotramoCreateWithoutEventosInput, eventotramoUncheckedCreateWithoutEventosInput> | eventotramoCreateWithoutEventosInput[] | eventotramoUncheckedCreateWithoutEventosInput[]
    connectOrCreate?: eventotramoCreateOrConnectWithoutEventosInput | eventotramoCreateOrConnectWithoutEventosInput[]
    createMany?: eventotramoCreateManyEventosInputEnvelope
    connect?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
  }

  export type eventotramoUncheckedCreateNestedManyWithoutEventosInput = {
    create?: XOR<eventotramoCreateWithoutEventosInput, eventotramoUncheckedCreateWithoutEventosInput> | eventotramoCreateWithoutEventosInput[] | eventotramoUncheckedCreateWithoutEventosInput[]
    connectOrCreate?: eventotramoCreateOrConnectWithoutEventosInput | eventotramoCreateOrConnectWithoutEventosInput[]
    createMany?: eventotramoCreateManyEventosInputEnvelope
    connect?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type eventotramoUpdateManyWithoutEventosNestedInput = {
    create?: XOR<eventotramoCreateWithoutEventosInput, eventotramoUncheckedCreateWithoutEventosInput> | eventotramoCreateWithoutEventosInput[] | eventotramoUncheckedCreateWithoutEventosInput[]
    connectOrCreate?: eventotramoCreateOrConnectWithoutEventosInput | eventotramoCreateOrConnectWithoutEventosInput[]
    upsert?: eventotramoUpsertWithWhereUniqueWithoutEventosInput | eventotramoUpsertWithWhereUniqueWithoutEventosInput[]
    createMany?: eventotramoCreateManyEventosInputEnvelope
    set?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
    disconnect?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
    delete?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
    connect?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
    update?: eventotramoUpdateWithWhereUniqueWithoutEventosInput | eventotramoUpdateWithWhereUniqueWithoutEventosInput[]
    updateMany?: eventotramoUpdateManyWithWhereWithoutEventosInput | eventotramoUpdateManyWithWhereWithoutEventosInput[]
    deleteMany?: eventotramoScalarWhereInput | eventotramoScalarWhereInput[]
  }

  export type eventotramoUncheckedUpdateManyWithoutEventosNestedInput = {
    create?: XOR<eventotramoCreateWithoutEventosInput, eventotramoUncheckedCreateWithoutEventosInput> | eventotramoCreateWithoutEventosInput[] | eventotramoUncheckedCreateWithoutEventosInput[]
    connectOrCreate?: eventotramoCreateOrConnectWithoutEventosInput | eventotramoCreateOrConnectWithoutEventosInput[]
    upsert?: eventotramoUpsertWithWhereUniqueWithoutEventosInput | eventotramoUpsertWithWhereUniqueWithoutEventosInput[]
    createMany?: eventotramoCreateManyEventosInputEnvelope
    set?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
    disconnect?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
    delete?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
    connect?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
    update?: eventotramoUpdateWithWhereUniqueWithoutEventosInput | eventotramoUpdateWithWhereUniqueWithoutEventosInput[]
    updateMany?: eventotramoUpdateManyWithWhereWithoutEventosInput | eventotramoUpdateManyWithWhereWithoutEventosInput[]
    deleteMany?: eventotramoScalarWhereInput | eventotramoScalarWhereInput[]
  }

  export type eventosCreateNestedOneWithoutEventotramoInput = {
    create?: XOR<eventosCreateWithoutEventotramoInput, eventosUncheckedCreateWithoutEventotramoInput>
    connectOrCreate?: eventosCreateOrConnectWithoutEventotramoInput
    connect?: eventosWhereUniqueInput
  }

  export type tramorutaCreateNestedOneWithoutEventotramoInput = {
    create?: XOR<tramorutaCreateWithoutEventotramoInput, tramorutaUncheckedCreateWithoutEventotramoInput>
    connectOrCreate?: tramorutaCreateOrConnectWithoutEventotramoInput
    connect?: tramorutaWhereUniqueInput
  }

  export type eventosUpdateOneRequiredWithoutEventotramoNestedInput = {
    create?: XOR<eventosCreateWithoutEventotramoInput, eventosUncheckedCreateWithoutEventotramoInput>
    connectOrCreate?: eventosCreateOrConnectWithoutEventotramoInput
    upsert?: eventosUpsertWithoutEventotramoInput
    connect?: eventosWhereUniqueInput
    update?: XOR<XOR<eventosUpdateToOneWithWhereWithoutEventotramoInput, eventosUpdateWithoutEventotramoInput>, eventosUncheckedUpdateWithoutEventotramoInput>
  }

  export type tramorutaUpdateOneRequiredWithoutEventotramoNestedInput = {
    create?: XOR<tramorutaCreateWithoutEventotramoInput, tramorutaUncheckedCreateWithoutEventotramoInput>
    connectOrCreate?: tramorutaCreateOrConnectWithoutEventotramoInput
    upsert?: tramorutaUpsertWithoutEventotramoInput
    connect?: tramorutaWhereUniqueInput
    update?: XOR<XOR<tramorutaUpdateToOneWithWhereWithoutEventotramoInput, tramorutaUpdateWithoutEventotramoInput>, tramorutaUncheckedUpdateWithoutEventotramoInput>
  }

  export type trenesCreateNestedOneWithoutPosiciontrenInput = {
    create?: XOR<trenesCreateWithoutPosiciontrenInput, trenesUncheckedCreateWithoutPosiciontrenInput>
    connectOrCreate?: trenesCreateOrConnectWithoutPosiciontrenInput
    connect?: trenesWhereUniqueInput
  }

  export type trenesUpdateOneRequiredWithoutPosiciontrenNestedInput = {
    create?: XOR<trenesCreateWithoutPosiciontrenInput, trenesUncheckedCreateWithoutPosiciontrenInput>
    connectOrCreate?: trenesCreateOrConnectWithoutPosiciontrenInput
    upsert?: trenesUpsertWithoutPosiciontrenInput
    connect?: trenesWhereUniqueInput
    update?: XOR<XOR<trenesUpdateToOneWithWhereWithoutPosiciontrenInput, trenesUpdateWithoutPosiciontrenInput>, trenesUncheckedUpdateWithoutPosiciontrenInput>
  }

  export type trenesCreateNestedOneWithoutPosiciontren_actualInput = {
    create?: XOR<trenesCreateWithoutPosiciontren_actualInput, trenesUncheckedCreateWithoutPosiciontren_actualInput>
    connectOrCreate?: trenesCreateOrConnectWithoutPosiciontren_actualInput
    connect?: trenesWhereUniqueInput
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type trenesUpdateOneRequiredWithoutPosiciontren_actualNestedInput = {
    create?: XOR<trenesCreateWithoutPosiciontren_actualInput, trenesUncheckedCreateWithoutPosiciontren_actualInput>
    connectOrCreate?: trenesCreateOrConnectWithoutPosiciontren_actualInput
    upsert?: trenesUpsertWithoutPosiciontren_actualInput
    connect?: trenesWhereUniqueInput
    update?: XOR<XOR<trenesUpdateToOneWithWhereWithoutPosiciontren_actualInput, trenesUpdateWithoutPosiciontren_actualInput>, trenesUncheckedUpdateWithoutPosiciontren_actualInput>
  }

  export type usuariosCreateNestedManyWithoutRolesInput = {
    create?: XOR<usuariosCreateWithoutRolesInput, usuariosUncheckedCreateWithoutRolesInput> | usuariosCreateWithoutRolesInput[] | usuariosUncheckedCreateWithoutRolesInput[]
    connectOrCreate?: usuariosCreateOrConnectWithoutRolesInput | usuariosCreateOrConnectWithoutRolesInput[]
    createMany?: usuariosCreateManyRolesInputEnvelope
    connect?: usuariosWhereUniqueInput | usuariosWhereUniqueInput[]
  }

  export type usuariosUncheckedCreateNestedManyWithoutRolesInput = {
    create?: XOR<usuariosCreateWithoutRolesInput, usuariosUncheckedCreateWithoutRolesInput> | usuariosCreateWithoutRolesInput[] | usuariosUncheckedCreateWithoutRolesInput[]
    connectOrCreate?: usuariosCreateOrConnectWithoutRolesInput | usuariosCreateOrConnectWithoutRolesInput[]
    createMany?: usuariosCreateManyRolesInputEnvelope
    connect?: usuariosWhereUniqueInput | usuariosWhereUniqueInput[]
  }

  export type usuariosUpdateManyWithoutRolesNestedInput = {
    create?: XOR<usuariosCreateWithoutRolesInput, usuariosUncheckedCreateWithoutRolesInput> | usuariosCreateWithoutRolesInput[] | usuariosUncheckedCreateWithoutRolesInput[]
    connectOrCreate?: usuariosCreateOrConnectWithoutRolesInput | usuariosCreateOrConnectWithoutRolesInput[]
    upsert?: usuariosUpsertWithWhereUniqueWithoutRolesInput | usuariosUpsertWithWhereUniqueWithoutRolesInput[]
    createMany?: usuariosCreateManyRolesInputEnvelope
    set?: usuariosWhereUniqueInput | usuariosWhereUniqueInput[]
    disconnect?: usuariosWhereUniqueInput | usuariosWhereUniqueInput[]
    delete?: usuariosWhereUniqueInput | usuariosWhereUniqueInput[]
    connect?: usuariosWhereUniqueInput | usuariosWhereUniqueInput[]
    update?: usuariosUpdateWithWhereUniqueWithoutRolesInput | usuariosUpdateWithWhereUniqueWithoutRolesInput[]
    updateMany?: usuariosUpdateManyWithWhereWithoutRolesInput | usuariosUpdateManyWithWhereWithoutRolesInput[]
    deleteMany?: usuariosScalarWhereInput | usuariosScalarWhereInput[]
  }

  export type usuariosUncheckedUpdateManyWithoutRolesNestedInput = {
    create?: XOR<usuariosCreateWithoutRolesInput, usuariosUncheckedCreateWithoutRolesInput> | usuariosCreateWithoutRolesInput[] | usuariosUncheckedCreateWithoutRolesInput[]
    connectOrCreate?: usuariosCreateOrConnectWithoutRolesInput | usuariosCreateOrConnectWithoutRolesInput[]
    upsert?: usuariosUpsertWithWhereUniqueWithoutRolesInput | usuariosUpsertWithWhereUniqueWithoutRolesInput[]
    createMany?: usuariosCreateManyRolesInputEnvelope
    set?: usuariosWhereUniqueInput | usuariosWhereUniqueInput[]
    disconnect?: usuariosWhereUniqueInput | usuariosWhereUniqueInput[]
    delete?: usuariosWhereUniqueInput | usuariosWhereUniqueInput[]
    connect?: usuariosWhereUniqueInput | usuariosWhereUniqueInput[]
    update?: usuariosUpdateWithWhereUniqueWithoutRolesInput | usuariosUpdateWithWhereUniqueWithoutRolesInput[]
    updateMany?: usuariosUpdateManyWithWhereWithoutRolesInput | usuariosUpdateManyWithWhereWithoutRolesInput[]
    deleteMany?: usuariosScalarWhereInput | usuariosScalarWhereInput[]
  }

  export type estacionesCreateNestedOneWithoutRutaestacionInput = {
    create?: XOR<estacionesCreateWithoutRutaestacionInput, estacionesUncheckedCreateWithoutRutaestacionInput>
    connectOrCreate?: estacionesCreateOrConnectWithoutRutaestacionInput
    connect?: estacionesWhereUniqueInput
  }

  export type rutasCreateNestedOneWithoutRutaestacionInput = {
    create?: XOR<rutasCreateWithoutRutaestacionInput, rutasUncheckedCreateWithoutRutaestacionInput>
    connectOrCreate?: rutasCreateOrConnectWithoutRutaestacionInput
    connect?: rutasWhereUniqueInput
  }

  export type estacionesUpdateOneRequiredWithoutRutaestacionNestedInput = {
    create?: XOR<estacionesCreateWithoutRutaestacionInput, estacionesUncheckedCreateWithoutRutaestacionInput>
    connectOrCreate?: estacionesCreateOrConnectWithoutRutaestacionInput
    upsert?: estacionesUpsertWithoutRutaestacionInput
    connect?: estacionesWhereUniqueInput
    update?: XOR<XOR<estacionesUpdateToOneWithWhereWithoutRutaestacionInput, estacionesUpdateWithoutRutaestacionInput>, estacionesUncheckedUpdateWithoutRutaestacionInput>
  }

  export type rutasUpdateOneRequiredWithoutRutaestacionNestedInput = {
    create?: XOR<rutasCreateWithoutRutaestacionInput, rutasUncheckedCreateWithoutRutaestacionInput>
    connectOrCreate?: rutasCreateOrConnectWithoutRutaestacionInput
    upsert?: rutasUpsertWithoutRutaestacionInput
    connect?: rutasWhereUniqueInput
    update?: XOR<XOR<rutasUpdateToOneWithWhereWithoutRutaestacionInput, rutasUpdateWithoutRutaestacionInput>, rutasUncheckedUpdateWithoutRutaestacionInput>
  }

  export type rutaestacionCreateNestedManyWithoutRutasInput = {
    create?: XOR<rutaestacionCreateWithoutRutasInput, rutaestacionUncheckedCreateWithoutRutasInput> | rutaestacionCreateWithoutRutasInput[] | rutaestacionUncheckedCreateWithoutRutasInput[]
    connectOrCreate?: rutaestacionCreateOrConnectWithoutRutasInput | rutaestacionCreateOrConnectWithoutRutasInput[]
    createMany?: rutaestacionCreateManyRutasInputEnvelope
    connect?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
  }

  export type tramorutaCreateNestedManyWithoutRutasInput = {
    create?: XOR<tramorutaCreateWithoutRutasInput, tramorutaUncheckedCreateWithoutRutasInput> | tramorutaCreateWithoutRutasInput[] | tramorutaUncheckedCreateWithoutRutasInput[]
    connectOrCreate?: tramorutaCreateOrConnectWithoutRutasInput | tramorutaCreateOrConnectWithoutRutasInput[]
    createMany?: tramorutaCreateManyRutasInputEnvelope
    connect?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
  }

  export type trenrutaCreateNestedManyWithoutRutasInput = {
    create?: XOR<trenrutaCreateWithoutRutasInput, trenrutaUncheckedCreateWithoutRutasInput> | trenrutaCreateWithoutRutasInput[] | trenrutaUncheckedCreateWithoutRutasInput[]
    connectOrCreate?: trenrutaCreateOrConnectWithoutRutasInput | trenrutaCreateOrConnectWithoutRutasInput[]
    createMany?: trenrutaCreateManyRutasInputEnvelope
    connect?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
  }

  export type rutaestacionUncheckedCreateNestedManyWithoutRutasInput = {
    create?: XOR<rutaestacionCreateWithoutRutasInput, rutaestacionUncheckedCreateWithoutRutasInput> | rutaestacionCreateWithoutRutasInput[] | rutaestacionUncheckedCreateWithoutRutasInput[]
    connectOrCreate?: rutaestacionCreateOrConnectWithoutRutasInput | rutaestacionCreateOrConnectWithoutRutasInput[]
    createMany?: rutaestacionCreateManyRutasInputEnvelope
    connect?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
  }

  export type tramorutaUncheckedCreateNestedManyWithoutRutasInput = {
    create?: XOR<tramorutaCreateWithoutRutasInput, tramorutaUncheckedCreateWithoutRutasInput> | tramorutaCreateWithoutRutasInput[] | tramorutaUncheckedCreateWithoutRutasInput[]
    connectOrCreate?: tramorutaCreateOrConnectWithoutRutasInput | tramorutaCreateOrConnectWithoutRutasInput[]
    createMany?: tramorutaCreateManyRutasInputEnvelope
    connect?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
  }

  export type trenrutaUncheckedCreateNestedManyWithoutRutasInput = {
    create?: XOR<trenrutaCreateWithoutRutasInput, trenrutaUncheckedCreateWithoutRutasInput> | trenrutaCreateWithoutRutasInput[] | trenrutaUncheckedCreateWithoutRutasInput[]
    connectOrCreate?: trenrutaCreateOrConnectWithoutRutasInput | trenrutaCreateOrConnectWithoutRutasInput[]
    createMany?: trenrutaCreateManyRutasInputEnvelope
    connect?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
  }

  export type rutaestacionUpdateManyWithoutRutasNestedInput = {
    create?: XOR<rutaestacionCreateWithoutRutasInput, rutaestacionUncheckedCreateWithoutRutasInput> | rutaestacionCreateWithoutRutasInput[] | rutaestacionUncheckedCreateWithoutRutasInput[]
    connectOrCreate?: rutaestacionCreateOrConnectWithoutRutasInput | rutaestacionCreateOrConnectWithoutRutasInput[]
    upsert?: rutaestacionUpsertWithWhereUniqueWithoutRutasInput | rutaestacionUpsertWithWhereUniqueWithoutRutasInput[]
    createMany?: rutaestacionCreateManyRutasInputEnvelope
    set?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
    disconnect?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
    delete?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
    connect?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
    update?: rutaestacionUpdateWithWhereUniqueWithoutRutasInput | rutaestacionUpdateWithWhereUniqueWithoutRutasInput[]
    updateMany?: rutaestacionUpdateManyWithWhereWithoutRutasInput | rutaestacionUpdateManyWithWhereWithoutRutasInput[]
    deleteMany?: rutaestacionScalarWhereInput | rutaestacionScalarWhereInput[]
  }

  export type tramorutaUpdateManyWithoutRutasNestedInput = {
    create?: XOR<tramorutaCreateWithoutRutasInput, tramorutaUncheckedCreateWithoutRutasInput> | tramorutaCreateWithoutRutasInput[] | tramorutaUncheckedCreateWithoutRutasInput[]
    connectOrCreate?: tramorutaCreateOrConnectWithoutRutasInput | tramorutaCreateOrConnectWithoutRutasInput[]
    upsert?: tramorutaUpsertWithWhereUniqueWithoutRutasInput | tramorutaUpsertWithWhereUniqueWithoutRutasInput[]
    createMany?: tramorutaCreateManyRutasInputEnvelope
    set?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    disconnect?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    delete?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    connect?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    update?: tramorutaUpdateWithWhereUniqueWithoutRutasInput | tramorutaUpdateWithWhereUniqueWithoutRutasInput[]
    updateMany?: tramorutaUpdateManyWithWhereWithoutRutasInput | tramorutaUpdateManyWithWhereWithoutRutasInput[]
    deleteMany?: tramorutaScalarWhereInput | tramorutaScalarWhereInput[]
  }

  export type trenrutaUpdateManyWithoutRutasNestedInput = {
    create?: XOR<trenrutaCreateWithoutRutasInput, trenrutaUncheckedCreateWithoutRutasInput> | trenrutaCreateWithoutRutasInput[] | trenrutaUncheckedCreateWithoutRutasInput[]
    connectOrCreate?: trenrutaCreateOrConnectWithoutRutasInput | trenrutaCreateOrConnectWithoutRutasInput[]
    upsert?: trenrutaUpsertWithWhereUniqueWithoutRutasInput | trenrutaUpsertWithWhereUniqueWithoutRutasInput[]
    createMany?: trenrutaCreateManyRutasInputEnvelope
    set?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    disconnect?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    delete?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    connect?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    update?: trenrutaUpdateWithWhereUniqueWithoutRutasInput | trenrutaUpdateWithWhereUniqueWithoutRutasInput[]
    updateMany?: trenrutaUpdateManyWithWhereWithoutRutasInput | trenrutaUpdateManyWithWhereWithoutRutasInput[]
    deleteMany?: trenrutaScalarWhereInput | trenrutaScalarWhereInput[]
  }

  export type rutaestacionUncheckedUpdateManyWithoutRutasNestedInput = {
    create?: XOR<rutaestacionCreateWithoutRutasInput, rutaestacionUncheckedCreateWithoutRutasInput> | rutaestacionCreateWithoutRutasInput[] | rutaestacionUncheckedCreateWithoutRutasInput[]
    connectOrCreate?: rutaestacionCreateOrConnectWithoutRutasInput | rutaestacionCreateOrConnectWithoutRutasInput[]
    upsert?: rutaestacionUpsertWithWhereUniqueWithoutRutasInput | rutaestacionUpsertWithWhereUniqueWithoutRutasInput[]
    createMany?: rutaestacionCreateManyRutasInputEnvelope
    set?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
    disconnect?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
    delete?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
    connect?: rutaestacionWhereUniqueInput | rutaestacionWhereUniqueInput[]
    update?: rutaestacionUpdateWithWhereUniqueWithoutRutasInput | rutaestacionUpdateWithWhereUniqueWithoutRutasInput[]
    updateMany?: rutaestacionUpdateManyWithWhereWithoutRutasInput | rutaestacionUpdateManyWithWhereWithoutRutasInput[]
    deleteMany?: rutaestacionScalarWhereInput | rutaestacionScalarWhereInput[]
  }

  export type tramorutaUncheckedUpdateManyWithoutRutasNestedInput = {
    create?: XOR<tramorutaCreateWithoutRutasInput, tramorutaUncheckedCreateWithoutRutasInput> | tramorutaCreateWithoutRutasInput[] | tramorutaUncheckedCreateWithoutRutasInput[]
    connectOrCreate?: tramorutaCreateOrConnectWithoutRutasInput | tramorutaCreateOrConnectWithoutRutasInput[]
    upsert?: tramorutaUpsertWithWhereUniqueWithoutRutasInput | tramorutaUpsertWithWhereUniqueWithoutRutasInput[]
    createMany?: tramorutaCreateManyRutasInputEnvelope
    set?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    disconnect?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    delete?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    connect?: tramorutaWhereUniqueInput | tramorutaWhereUniqueInput[]
    update?: tramorutaUpdateWithWhereUniqueWithoutRutasInput | tramorutaUpdateWithWhereUniqueWithoutRutasInput[]
    updateMany?: tramorutaUpdateManyWithWhereWithoutRutasInput | tramorutaUpdateManyWithWhereWithoutRutasInput[]
    deleteMany?: tramorutaScalarWhereInput | tramorutaScalarWhereInput[]
  }

  export type trenrutaUncheckedUpdateManyWithoutRutasNestedInput = {
    create?: XOR<trenrutaCreateWithoutRutasInput, trenrutaUncheckedCreateWithoutRutasInput> | trenrutaCreateWithoutRutasInput[] | trenrutaUncheckedCreateWithoutRutasInput[]
    connectOrCreate?: trenrutaCreateOrConnectWithoutRutasInput | trenrutaCreateOrConnectWithoutRutasInput[]
    upsert?: trenrutaUpsertWithWhereUniqueWithoutRutasInput | trenrutaUpsertWithWhereUniqueWithoutRutasInput[]
    createMany?: trenrutaCreateManyRutasInputEnvelope
    set?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    disconnect?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    delete?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    connect?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    update?: trenrutaUpdateWithWhereUniqueWithoutRutasInput | trenrutaUpdateWithWhereUniqueWithoutRutasInput[]
    updateMany?: trenrutaUpdateManyWithWhereWithoutRutasInput | trenrutaUpdateManyWithWhereWithoutRutasInput[]
    deleteMany?: trenrutaScalarWhereInput | trenrutaScalarWhereInput[]
  }

  export type eventotramoCreateNestedManyWithoutTramorutaInput = {
    create?: XOR<eventotramoCreateWithoutTramorutaInput, eventotramoUncheckedCreateWithoutTramorutaInput> | eventotramoCreateWithoutTramorutaInput[] | eventotramoUncheckedCreateWithoutTramorutaInput[]
    connectOrCreate?: eventotramoCreateOrConnectWithoutTramorutaInput | eventotramoCreateOrConnectWithoutTramorutaInput[]
    createMany?: eventotramoCreateManyTramorutaInputEnvelope
    connect?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
  }

  export type estacionesCreateNestedOneWithoutEstacionFinInput = {
    create?: XOR<estacionesCreateWithoutEstacionFinInput, estacionesUncheckedCreateWithoutEstacionFinInput>
    connectOrCreate?: estacionesCreateOrConnectWithoutEstacionFinInput
    connect?: estacionesWhereUniqueInput
  }

  export type estacionesCreateNestedOneWithoutEstacionInicioInput = {
    create?: XOR<estacionesCreateWithoutEstacionInicioInput, estacionesUncheckedCreateWithoutEstacionInicioInput>
    connectOrCreate?: estacionesCreateOrConnectWithoutEstacionInicioInput
    connect?: estacionesWhereUniqueInput
  }

  export type rutasCreateNestedOneWithoutTramorutaInput = {
    create?: XOR<rutasCreateWithoutTramorutaInput, rutasUncheckedCreateWithoutTramorutaInput>
    connectOrCreate?: rutasCreateOrConnectWithoutTramorutaInput
    connect?: rutasWhereUniqueInput
  }

  export type eventotramoUncheckedCreateNestedManyWithoutTramorutaInput = {
    create?: XOR<eventotramoCreateWithoutTramorutaInput, eventotramoUncheckedCreateWithoutTramorutaInput> | eventotramoCreateWithoutTramorutaInput[] | eventotramoUncheckedCreateWithoutTramorutaInput[]
    connectOrCreate?: eventotramoCreateOrConnectWithoutTramorutaInput | eventotramoCreateOrConnectWithoutTramorutaInput[]
    createMany?: eventotramoCreateManyTramorutaInputEnvelope
    connect?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
  }

  export type eventotramoUpdateManyWithoutTramorutaNestedInput = {
    create?: XOR<eventotramoCreateWithoutTramorutaInput, eventotramoUncheckedCreateWithoutTramorutaInput> | eventotramoCreateWithoutTramorutaInput[] | eventotramoUncheckedCreateWithoutTramorutaInput[]
    connectOrCreate?: eventotramoCreateOrConnectWithoutTramorutaInput | eventotramoCreateOrConnectWithoutTramorutaInput[]
    upsert?: eventotramoUpsertWithWhereUniqueWithoutTramorutaInput | eventotramoUpsertWithWhereUniqueWithoutTramorutaInput[]
    createMany?: eventotramoCreateManyTramorutaInputEnvelope
    set?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
    disconnect?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
    delete?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
    connect?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
    update?: eventotramoUpdateWithWhereUniqueWithoutTramorutaInput | eventotramoUpdateWithWhereUniqueWithoutTramorutaInput[]
    updateMany?: eventotramoUpdateManyWithWhereWithoutTramorutaInput | eventotramoUpdateManyWithWhereWithoutTramorutaInput[]
    deleteMany?: eventotramoScalarWhereInput | eventotramoScalarWhereInput[]
  }

  export type estacionesUpdateOneRequiredWithoutEstacionFinNestedInput = {
    create?: XOR<estacionesCreateWithoutEstacionFinInput, estacionesUncheckedCreateWithoutEstacionFinInput>
    connectOrCreate?: estacionesCreateOrConnectWithoutEstacionFinInput
    upsert?: estacionesUpsertWithoutEstacionFinInput
    connect?: estacionesWhereUniqueInput
    update?: XOR<XOR<estacionesUpdateToOneWithWhereWithoutEstacionFinInput, estacionesUpdateWithoutEstacionFinInput>, estacionesUncheckedUpdateWithoutEstacionFinInput>
  }

  export type estacionesUpdateOneRequiredWithoutEstacionInicioNestedInput = {
    create?: XOR<estacionesCreateWithoutEstacionInicioInput, estacionesUncheckedCreateWithoutEstacionInicioInput>
    connectOrCreate?: estacionesCreateOrConnectWithoutEstacionInicioInput
    upsert?: estacionesUpsertWithoutEstacionInicioInput
    connect?: estacionesWhereUniqueInput
    update?: XOR<XOR<estacionesUpdateToOneWithWhereWithoutEstacionInicioInput, estacionesUpdateWithoutEstacionInicioInput>, estacionesUncheckedUpdateWithoutEstacionInicioInput>
  }

  export type rutasUpdateOneRequiredWithoutTramorutaNestedInput = {
    create?: XOR<rutasCreateWithoutTramorutaInput, rutasUncheckedCreateWithoutTramorutaInput>
    connectOrCreate?: rutasCreateOrConnectWithoutTramorutaInput
    upsert?: rutasUpsertWithoutTramorutaInput
    connect?: rutasWhereUniqueInput
    update?: XOR<XOR<rutasUpdateToOneWithWhereWithoutTramorutaInput, rutasUpdateWithoutTramorutaInput>, rutasUncheckedUpdateWithoutTramorutaInput>
  }

  export type eventotramoUncheckedUpdateManyWithoutTramorutaNestedInput = {
    create?: XOR<eventotramoCreateWithoutTramorutaInput, eventotramoUncheckedCreateWithoutTramorutaInput> | eventotramoCreateWithoutTramorutaInput[] | eventotramoUncheckedCreateWithoutTramorutaInput[]
    connectOrCreate?: eventotramoCreateOrConnectWithoutTramorutaInput | eventotramoCreateOrConnectWithoutTramorutaInput[]
    upsert?: eventotramoUpsertWithWhereUniqueWithoutTramorutaInput | eventotramoUpsertWithWhereUniqueWithoutTramorutaInput[]
    createMany?: eventotramoCreateManyTramorutaInputEnvelope
    set?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
    disconnect?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
    delete?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
    connect?: eventotramoWhereUniqueInput | eventotramoWhereUniqueInput[]
    update?: eventotramoUpdateWithWhereUniqueWithoutTramorutaInput | eventotramoUpdateWithWhereUniqueWithoutTramorutaInput[]
    updateMany?: eventotramoUpdateManyWithWhereWithoutTramorutaInput | eventotramoUpdateManyWithWhereWithoutTramorutaInput[]
    deleteMany?: eventotramoScalarWhereInput | eventotramoScalarWhereInput[]
  }

  export type posiciontrenCreateNestedManyWithoutTrenesInput = {
    create?: XOR<posiciontrenCreateWithoutTrenesInput, posiciontrenUncheckedCreateWithoutTrenesInput> | posiciontrenCreateWithoutTrenesInput[] | posiciontrenUncheckedCreateWithoutTrenesInput[]
    connectOrCreate?: posiciontrenCreateOrConnectWithoutTrenesInput | posiciontrenCreateOrConnectWithoutTrenesInput[]
    createMany?: posiciontrenCreateManyTrenesInputEnvelope
    connect?: posiciontrenWhereUniqueInput | posiciontrenWhereUniqueInput[]
  }

  export type posiciontren_actualCreateNestedOneWithoutTrenesInput = {
    create?: XOR<posiciontren_actualCreateWithoutTrenesInput, posiciontren_actualUncheckedCreateWithoutTrenesInput>
    connectOrCreate?: posiciontren_actualCreateOrConnectWithoutTrenesInput
    connect?: posiciontren_actualWhereUniqueInput
  }

  export type trenrutaCreateNestedManyWithoutTrenesInput = {
    create?: XOR<trenrutaCreateWithoutTrenesInput, trenrutaUncheckedCreateWithoutTrenesInput> | trenrutaCreateWithoutTrenesInput[] | trenrutaUncheckedCreateWithoutTrenesInput[]
    connectOrCreate?: trenrutaCreateOrConnectWithoutTrenesInput | trenrutaCreateOrConnectWithoutTrenesInput[]
    createMany?: trenrutaCreateManyTrenesInputEnvelope
    connect?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
  }

  export type posiciontrenUncheckedCreateNestedManyWithoutTrenesInput = {
    create?: XOR<posiciontrenCreateWithoutTrenesInput, posiciontrenUncheckedCreateWithoutTrenesInput> | posiciontrenCreateWithoutTrenesInput[] | posiciontrenUncheckedCreateWithoutTrenesInput[]
    connectOrCreate?: posiciontrenCreateOrConnectWithoutTrenesInput | posiciontrenCreateOrConnectWithoutTrenesInput[]
    createMany?: posiciontrenCreateManyTrenesInputEnvelope
    connect?: posiciontrenWhereUniqueInput | posiciontrenWhereUniqueInput[]
  }

  export type posiciontren_actualUncheckedCreateNestedOneWithoutTrenesInput = {
    create?: XOR<posiciontren_actualCreateWithoutTrenesInput, posiciontren_actualUncheckedCreateWithoutTrenesInput>
    connectOrCreate?: posiciontren_actualCreateOrConnectWithoutTrenesInput
    connect?: posiciontren_actualWhereUniqueInput
  }

  export type trenrutaUncheckedCreateNestedManyWithoutTrenesInput = {
    create?: XOR<trenrutaCreateWithoutTrenesInput, trenrutaUncheckedCreateWithoutTrenesInput> | trenrutaCreateWithoutTrenesInput[] | trenrutaUncheckedCreateWithoutTrenesInput[]
    connectOrCreate?: trenrutaCreateOrConnectWithoutTrenesInput | trenrutaCreateOrConnectWithoutTrenesInput[]
    createMany?: trenrutaCreateManyTrenesInputEnvelope
    connect?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
  }

  export type posiciontrenUpdateManyWithoutTrenesNestedInput = {
    create?: XOR<posiciontrenCreateWithoutTrenesInput, posiciontrenUncheckedCreateWithoutTrenesInput> | posiciontrenCreateWithoutTrenesInput[] | posiciontrenUncheckedCreateWithoutTrenesInput[]
    connectOrCreate?: posiciontrenCreateOrConnectWithoutTrenesInput | posiciontrenCreateOrConnectWithoutTrenesInput[]
    upsert?: posiciontrenUpsertWithWhereUniqueWithoutTrenesInput | posiciontrenUpsertWithWhereUniqueWithoutTrenesInput[]
    createMany?: posiciontrenCreateManyTrenesInputEnvelope
    set?: posiciontrenWhereUniqueInput | posiciontrenWhereUniqueInput[]
    disconnect?: posiciontrenWhereUniqueInput | posiciontrenWhereUniqueInput[]
    delete?: posiciontrenWhereUniqueInput | posiciontrenWhereUniqueInput[]
    connect?: posiciontrenWhereUniqueInput | posiciontrenWhereUniqueInput[]
    update?: posiciontrenUpdateWithWhereUniqueWithoutTrenesInput | posiciontrenUpdateWithWhereUniqueWithoutTrenesInput[]
    updateMany?: posiciontrenUpdateManyWithWhereWithoutTrenesInput | posiciontrenUpdateManyWithWhereWithoutTrenesInput[]
    deleteMany?: posiciontrenScalarWhereInput | posiciontrenScalarWhereInput[]
  }

  export type posiciontren_actualUpdateOneWithoutTrenesNestedInput = {
    create?: XOR<posiciontren_actualCreateWithoutTrenesInput, posiciontren_actualUncheckedCreateWithoutTrenesInput>
    connectOrCreate?: posiciontren_actualCreateOrConnectWithoutTrenesInput
    upsert?: posiciontren_actualUpsertWithoutTrenesInput
    disconnect?: posiciontren_actualWhereInput | boolean
    delete?: posiciontren_actualWhereInput | boolean
    connect?: posiciontren_actualWhereUniqueInput
    update?: XOR<XOR<posiciontren_actualUpdateToOneWithWhereWithoutTrenesInput, posiciontren_actualUpdateWithoutTrenesInput>, posiciontren_actualUncheckedUpdateWithoutTrenesInput>
  }

  export type trenrutaUpdateManyWithoutTrenesNestedInput = {
    create?: XOR<trenrutaCreateWithoutTrenesInput, trenrutaUncheckedCreateWithoutTrenesInput> | trenrutaCreateWithoutTrenesInput[] | trenrutaUncheckedCreateWithoutTrenesInput[]
    connectOrCreate?: trenrutaCreateOrConnectWithoutTrenesInput | trenrutaCreateOrConnectWithoutTrenesInput[]
    upsert?: trenrutaUpsertWithWhereUniqueWithoutTrenesInput | trenrutaUpsertWithWhereUniqueWithoutTrenesInput[]
    createMany?: trenrutaCreateManyTrenesInputEnvelope
    set?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    disconnect?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    delete?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    connect?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    update?: trenrutaUpdateWithWhereUniqueWithoutTrenesInput | trenrutaUpdateWithWhereUniqueWithoutTrenesInput[]
    updateMany?: trenrutaUpdateManyWithWhereWithoutTrenesInput | trenrutaUpdateManyWithWhereWithoutTrenesInput[]
    deleteMany?: trenrutaScalarWhereInput | trenrutaScalarWhereInput[]
  }

  export type posiciontrenUncheckedUpdateManyWithoutTrenesNestedInput = {
    create?: XOR<posiciontrenCreateWithoutTrenesInput, posiciontrenUncheckedCreateWithoutTrenesInput> | posiciontrenCreateWithoutTrenesInput[] | posiciontrenUncheckedCreateWithoutTrenesInput[]
    connectOrCreate?: posiciontrenCreateOrConnectWithoutTrenesInput | posiciontrenCreateOrConnectWithoutTrenesInput[]
    upsert?: posiciontrenUpsertWithWhereUniqueWithoutTrenesInput | posiciontrenUpsertWithWhereUniqueWithoutTrenesInput[]
    createMany?: posiciontrenCreateManyTrenesInputEnvelope
    set?: posiciontrenWhereUniqueInput | posiciontrenWhereUniqueInput[]
    disconnect?: posiciontrenWhereUniqueInput | posiciontrenWhereUniqueInput[]
    delete?: posiciontrenWhereUniqueInput | posiciontrenWhereUniqueInput[]
    connect?: posiciontrenWhereUniqueInput | posiciontrenWhereUniqueInput[]
    update?: posiciontrenUpdateWithWhereUniqueWithoutTrenesInput | posiciontrenUpdateWithWhereUniqueWithoutTrenesInput[]
    updateMany?: posiciontrenUpdateManyWithWhereWithoutTrenesInput | posiciontrenUpdateManyWithWhereWithoutTrenesInput[]
    deleteMany?: posiciontrenScalarWhereInput | posiciontrenScalarWhereInput[]
  }

  export type posiciontren_actualUncheckedUpdateOneWithoutTrenesNestedInput = {
    create?: XOR<posiciontren_actualCreateWithoutTrenesInput, posiciontren_actualUncheckedCreateWithoutTrenesInput>
    connectOrCreate?: posiciontren_actualCreateOrConnectWithoutTrenesInput
    upsert?: posiciontren_actualUpsertWithoutTrenesInput
    disconnect?: posiciontren_actualWhereInput | boolean
    delete?: posiciontren_actualWhereInput | boolean
    connect?: posiciontren_actualWhereUniqueInput
    update?: XOR<XOR<posiciontren_actualUpdateToOneWithWhereWithoutTrenesInput, posiciontren_actualUpdateWithoutTrenesInput>, posiciontren_actualUncheckedUpdateWithoutTrenesInput>
  }

  export type trenrutaUncheckedUpdateManyWithoutTrenesNestedInput = {
    create?: XOR<trenrutaCreateWithoutTrenesInput, trenrutaUncheckedCreateWithoutTrenesInput> | trenrutaCreateWithoutTrenesInput[] | trenrutaUncheckedCreateWithoutTrenesInput[]
    connectOrCreate?: trenrutaCreateOrConnectWithoutTrenesInput | trenrutaCreateOrConnectWithoutTrenesInput[]
    upsert?: trenrutaUpsertWithWhereUniqueWithoutTrenesInput | trenrutaUpsertWithWhereUniqueWithoutTrenesInput[]
    createMany?: trenrutaCreateManyTrenesInputEnvelope
    set?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    disconnect?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    delete?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    connect?: trenrutaWhereUniqueInput | trenrutaWhereUniqueInput[]
    update?: trenrutaUpdateWithWhereUniqueWithoutTrenesInput | trenrutaUpdateWithWhereUniqueWithoutTrenesInput[]
    updateMany?: trenrutaUpdateManyWithWhereWithoutTrenesInput | trenrutaUpdateManyWithWhereWithoutTrenesInput[]
    deleteMany?: trenrutaScalarWhereInput | trenrutaScalarWhereInput[]
  }

  export type rutasCreateNestedOneWithoutTrenrutaInput = {
    create?: XOR<rutasCreateWithoutTrenrutaInput, rutasUncheckedCreateWithoutTrenrutaInput>
    connectOrCreate?: rutasCreateOrConnectWithoutTrenrutaInput
    connect?: rutasWhereUniqueInput
  }

  export type trenesCreateNestedOneWithoutTrenrutaInput = {
    create?: XOR<trenesCreateWithoutTrenrutaInput, trenesUncheckedCreateWithoutTrenrutaInput>
    connectOrCreate?: trenesCreateOrConnectWithoutTrenrutaInput
    connect?: trenesWhereUniqueInput
  }

  export type estacionesCreateNestedOneWithoutTrenrutaDestinoInput = {
    create?: XOR<estacionesCreateWithoutTrenrutaDestinoInput, estacionesUncheckedCreateWithoutTrenrutaDestinoInput>
    connectOrCreate?: estacionesCreateOrConnectWithoutTrenrutaDestinoInput
    connect?: estacionesWhereUniqueInput
  }

  export type rutasUpdateOneWithoutTrenrutaNestedInput = {
    create?: XOR<rutasCreateWithoutTrenrutaInput, rutasUncheckedCreateWithoutTrenrutaInput>
    connectOrCreate?: rutasCreateOrConnectWithoutTrenrutaInput
    upsert?: rutasUpsertWithoutTrenrutaInput
    disconnect?: rutasWhereInput | boolean
    delete?: rutasWhereInput | boolean
    connect?: rutasWhereUniqueInput
    update?: XOR<XOR<rutasUpdateToOneWithWhereWithoutTrenrutaInput, rutasUpdateWithoutTrenrutaInput>, rutasUncheckedUpdateWithoutTrenrutaInput>
  }

  export type trenesUpdateOneRequiredWithoutTrenrutaNestedInput = {
    create?: XOR<trenesCreateWithoutTrenrutaInput, trenesUncheckedCreateWithoutTrenrutaInput>
    connectOrCreate?: trenesCreateOrConnectWithoutTrenrutaInput
    upsert?: trenesUpsertWithoutTrenrutaInput
    connect?: trenesWhereUniqueInput
    update?: XOR<XOR<trenesUpdateToOneWithWhereWithoutTrenrutaInput, trenesUpdateWithoutTrenrutaInput>, trenesUncheckedUpdateWithoutTrenrutaInput>
  }

  export type estacionesUpdateOneWithoutTrenrutaDestinoNestedInput = {
    create?: XOR<estacionesCreateWithoutTrenrutaDestinoInput, estacionesUncheckedCreateWithoutTrenrutaDestinoInput>
    connectOrCreate?: estacionesCreateOrConnectWithoutTrenrutaDestinoInput
    upsert?: estacionesUpsertWithoutTrenrutaDestinoInput
    disconnect?: estacionesWhereInput | boolean
    delete?: estacionesWhereInput | boolean
    connect?: estacionesWhereUniqueInput
    update?: XOR<XOR<estacionesUpdateToOneWithWhereWithoutTrenrutaDestinoInput, estacionesUpdateWithoutTrenrutaDestinoInput>, estacionesUncheckedUpdateWithoutTrenrutaDestinoInput>
  }

  export type rolesCreateNestedOneWithoutUsuariosInput = {
    create?: XOR<rolesCreateWithoutUsuariosInput, rolesUncheckedCreateWithoutUsuariosInput>
    connectOrCreate?: rolesCreateOrConnectWithoutUsuariosInput
    connect?: rolesWhereUniqueInput
  }

  export type rolesUpdateOneRequiredWithoutUsuariosNestedInput = {
    create?: XOR<rolesCreateWithoutUsuariosInput, rolesUncheckedCreateWithoutUsuariosInput>
    connectOrCreate?: rolesCreateOrConnectWithoutUsuariosInput
    upsert?: rolesUpsertWithoutUsuariosInput
    connect?: rolesWhereUniqueInput
    update?: XOR<XOR<rolesUpdateToOneWithWhereWithoutUsuariosInput, rolesUpdateWithoutUsuariosInput>, rolesUncheckedUpdateWithoutUsuariosInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type rutaestacionCreateWithoutEstacionesInput = {
    Orden: number
    rutas: rutasCreateNestedOneWithoutRutaestacionInput
  }

  export type rutaestacionUncheckedCreateWithoutEstacionesInput = {
    idRutaEstacion?: number
    idRuta: number
    Orden: number
  }

  export type rutaestacionCreateOrConnectWithoutEstacionesInput = {
    where: rutaestacionWhereUniqueInput
    create: XOR<rutaestacionCreateWithoutEstacionesInput, rutaestacionUncheckedCreateWithoutEstacionesInput>
  }

  export type rutaestacionCreateManyEstacionesInputEnvelope = {
    data: rutaestacionCreateManyEstacionesInput | rutaestacionCreateManyEstacionesInput[]
    skipDuplicates?: boolean
  }

  export type tramorutaCreateWithoutEstacionFinInput = {
    distancia_km: Decimal | DecimalJsLike | number | string
    ordenTramo: number
    eventotramo?: eventotramoCreateNestedManyWithoutTramorutaInput
    EstacionInicio: estacionesCreateNestedOneWithoutEstacionInicioInput
    rutas: rutasCreateNestedOneWithoutTramorutaInput
  }

  export type tramorutaUncheckedCreateWithoutEstacionFinInput = {
    idTramoRuta?: number
    idRuta: number
    idEstacionInicio: number
    distancia_km: Decimal | DecimalJsLike | number | string
    ordenTramo: number
    eventotramo?: eventotramoUncheckedCreateNestedManyWithoutTramorutaInput
  }

  export type tramorutaCreateOrConnectWithoutEstacionFinInput = {
    where: tramorutaWhereUniqueInput
    create: XOR<tramorutaCreateWithoutEstacionFinInput, tramorutaUncheckedCreateWithoutEstacionFinInput>
  }

  export type tramorutaCreateManyEstacionFinInputEnvelope = {
    data: tramorutaCreateManyEstacionFinInput | tramorutaCreateManyEstacionFinInput[]
    skipDuplicates?: boolean
  }

  export type tramorutaCreateWithoutEstacionInicioInput = {
    distancia_km: Decimal | DecimalJsLike | number | string
    ordenTramo: number
    eventotramo?: eventotramoCreateNestedManyWithoutTramorutaInput
    EstacionFin: estacionesCreateNestedOneWithoutEstacionFinInput
    rutas: rutasCreateNestedOneWithoutTramorutaInput
  }

  export type tramorutaUncheckedCreateWithoutEstacionInicioInput = {
    idTramoRuta?: number
    idRuta: number
    idEstacionFin: number
    distancia_km: Decimal | DecimalJsLike | number | string
    ordenTramo: number
    eventotramo?: eventotramoUncheckedCreateNestedManyWithoutTramorutaInput
  }

  export type tramorutaCreateOrConnectWithoutEstacionInicioInput = {
    where: tramorutaWhereUniqueInput
    create: XOR<tramorutaCreateWithoutEstacionInicioInput, tramorutaUncheckedCreateWithoutEstacionInicioInput>
  }

  export type tramorutaCreateManyEstacionInicioInputEnvelope = {
    data: tramorutaCreateManyEstacionInicioInput | tramorutaCreateManyEstacionInicioInput[]
    skipDuplicates?: boolean
  }

  export type trenrutaCreateWithoutDestinoPersonalizadoInput = {
    fechainicio: Date | string
    fechafin?: Date | string | null
    sentidoInverso?: boolean
    rutas?: rutasCreateNestedOneWithoutTrenrutaInput
    trenes: trenesCreateNestedOneWithoutTrenrutaInput
  }

  export type trenrutaUncheckedCreateWithoutDestinoPersonalizadoInput = {
    idTrenRuta?: number
    idTren: number
    idRuta?: number | null
    fechainicio: Date | string
    fechafin?: Date | string | null
    sentidoInverso?: boolean
  }

  export type trenrutaCreateOrConnectWithoutDestinoPersonalizadoInput = {
    where: trenrutaWhereUniqueInput
    create: XOR<trenrutaCreateWithoutDestinoPersonalizadoInput, trenrutaUncheckedCreateWithoutDestinoPersonalizadoInput>
  }

  export type trenrutaCreateManyDestinoPersonalizadoInputEnvelope = {
    data: trenrutaCreateManyDestinoPersonalizadoInput | trenrutaCreateManyDestinoPersonalizadoInput[]
    skipDuplicates?: boolean
  }

  export type rutaestacionUpsertWithWhereUniqueWithoutEstacionesInput = {
    where: rutaestacionWhereUniqueInput
    update: XOR<rutaestacionUpdateWithoutEstacionesInput, rutaestacionUncheckedUpdateWithoutEstacionesInput>
    create: XOR<rutaestacionCreateWithoutEstacionesInput, rutaestacionUncheckedCreateWithoutEstacionesInput>
  }

  export type rutaestacionUpdateWithWhereUniqueWithoutEstacionesInput = {
    where: rutaestacionWhereUniqueInput
    data: XOR<rutaestacionUpdateWithoutEstacionesInput, rutaestacionUncheckedUpdateWithoutEstacionesInput>
  }

  export type rutaestacionUpdateManyWithWhereWithoutEstacionesInput = {
    where: rutaestacionScalarWhereInput
    data: XOR<rutaestacionUpdateManyMutationInput, rutaestacionUncheckedUpdateManyWithoutEstacionesInput>
  }

  export type rutaestacionScalarWhereInput = {
    AND?: rutaestacionScalarWhereInput | rutaestacionScalarWhereInput[]
    OR?: rutaestacionScalarWhereInput[]
    NOT?: rutaestacionScalarWhereInput | rutaestacionScalarWhereInput[]
    idRutaEstacion?: IntFilter<"rutaestacion"> | number
    idRuta?: IntFilter<"rutaestacion"> | number
    idEstacion?: IntFilter<"rutaestacion"> | number
    Orden?: IntFilter<"rutaestacion"> | number
  }

  export type tramorutaUpsertWithWhereUniqueWithoutEstacionFinInput = {
    where: tramorutaWhereUniqueInput
    update: XOR<tramorutaUpdateWithoutEstacionFinInput, tramorutaUncheckedUpdateWithoutEstacionFinInput>
    create: XOR<tramorutaCreateWithoutEstacionFinInput, tramorutaUncheckedCreateWithoutEstacionFinInput>
  }

  export type tramorutaUpdateWithWhereUniqueWithoutEstacionFinInput = {
    where: tramorutaWhereUniqueInput
    data: XOR<tramorutaUpdateWithoutEstacionFinInput, tramorutaUncheckedUpdateWithoutEstacionFinInput>
  }

  export type tramorutaUpdateManyWithWhereWithoutEstacionFinInput = {
    where: tramorutaScalarWhereInput
    data: XOR<tramorutaUpdateManyMutationInput, tramorutaUncheckedUpdateManyWithoutEstacionFinInput>
  }

  export type tramorutaScalarWhereInput = {
    AND?: tramorutaScalarWhereInput | tramorutaScalarWhereInput[]
    OR?: tramorutaScalarWhereInput[]
    NOT?: tramorutaScalarWhereInput | tramorutaScalarWhereInput[]
    idTramoRuta?: IntFilter<"tramoruta"> | number
    idRuta?: IntFilter<"tramoruta"> | number
    idEstacionInicio?: IntFilter<"tramoruta"> | number
    idEstacionFin?: IntFilter<"tramoruta"> | number
    distancia_km?: DecimalFilter<"tramoruta"> | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntFilter<"tramoruta"> | number
  }

  export type tramorutaUpsertWithWhereUniqueWithoutEstacionInicioInput = {
    where: tramorutaWhereUniqueInput
    update: XOR<tramorutaUpdateWithoutEstacionInicioInput, tramorutaUncheckedUpdateWithoutEstacionInicioInput>
    create: XOR<tramorutaCreateWithoutEstacionInicioInput, tramorutaUncheckedCreateWithoutEstacionInicioInput>
  }

  export type tramorutaUpdateWithWhereUniqueWithoutEstacionInicioInput = {
    where: tramorutaWhereUniqueInput
    data: XOR<tramorutaUpdateWithoutEstacionInicioInput, tramorutaUncheckedUpdateWithoutEstacionInicioInput>
  }

  export type tramorutaUpdateManyWithWhereWithoutEstacionInicioInput = {
    where: tramorutaScalarWhereInput
    data: XOR<tramorutaUpdateManyMutationInput, tramorutaUncheckedUpdateManyWithoutEstacionInicioInput>
  }

  export type trenrutaUpsertWithWhereUniqueWithoutDestinoPersonalizadoInput = {
    where: trenrutaWhereUniqueInput
    update: XOR<trenrutaUpdateWithoutDestinoPersonalizadoInput, trenrutaUncheckedUpdateWithoutDestinoPersonalizadoInput>
    create: XOR<trenrutaCreateWithoutDestinoPersonalizadoInput, trenrutaUncheckedCreateWithoutDestinoPersonalizadoInput>
  }

  export type trenrutaUpdateWithWhereUniqueWithoutDestinoPersonalizadoInput = {
    where: trenrutaWhereUniqueInput
    data: XOR<trenrutaUpdateWithoutDestinoPersonalizadoInput, trenrutaUncheckedUpdateWithoutDestinoPersonalizadoInput>
  }

  export type trenrutaUpdateManyWithWhereWithoutDestinoPersonalizadoInput = {
    where: trenrutaScalarWhereInput
    data: XOR<trenrutaUpdateManyMutationInput, trenrutaUncheckedUpdateManyWithoutDestinoPersonalizadoInput>
  }

  export type trenrutaScalarWhereInput = {
    AND?: trenrutaScalarWhereInput | trenrutaScalarWhereInput[]
    OR?: trenrutaScalarWhereInput[]
    NOT?: trenrutaScalarWhereInput | trenrutaScalarWhereInput[]
    idTrenRuta?: IntFilter<"trenruta"> | number
    idTren?: IntFilter<"trenruta"> | number
    idRuta?: IntNullableFilter<"trenruta"> | number | null
    fechainicio?: DateTimeFilter<"trenruta"> | Date | string
    fechafin?: DateTimeNullableFilter<"trenruta"> | Date | string | null
    sentidoInverso?: BoolFilter<"trenruta"> | boolean
    destinoPersonalizadoId?: IntNullableFilter<"trenruta"> | number | null
  }

  export type eventotramoCreateWithoutEventosInput = {
    bloqueaPaso?: boolean
    tramoruta: tramorutaCreateNestedOneWithoutEventotramoInput
  }

  export type eventotramoUncheckedCreateWithoutEventosInput = {
    idEventoTramo?: number
    idTramo: number
    bloqueaPaso?: boolean
  }

  export type eventotramoCreateOrConnectWithoutEventosInput = {
    where: eventotramoWhereUniqueInput
    create: XOR<eventotramoCreateWithoutEventosInput, eventotramoUncheckedCreateWithoutEventosInput>
  }

  export type eventotramoCreateManyEventosInputEnvelope = {
    data: eventotramoCreateManyEventosInput | eventotramoCreateManyEventosInput[]
    skipDuplicates?: boolean
  }

  export type eventotramoUpsertWithWhereUniqueWithoutEventosInput = {
    where: eventotramoWhereUniqueInput
    update: XOR<eventotramoUpdateWithoutEventosInput, eventotramoUncheckedUpdateWithoutEventosInput>
    create: XOR<eventotramoCreateWithoutEventosInput, eventotramoUncheckedCreateWithoutEventosInput>
  }

  export type eventotramoUpdateWithWhereUniqueWithoutEventosInput = {
    where: eventotramoWhereUniqueInput
    data: XOR<eventotramoUpdateWithoutEventosInput, eventotramoUncheckedUpdateWithoutEventosInput>
  }

  export type eventotramoUpdateManyWithWhereWithoutEventosInput = {
    where: eventotramoScalarWhereInput
    data: XOR<eventotramoUpdateManyMutationInput, eventotramoUncheckedUpdateManyWithoutEventosInput>
  }

  export type eventotramoScalarWhereInput = {
    AND?: eventotramoScalarWhereInput | eventotramoScalarWhereInput[]
    OR?: eventotramoScalarWhereInput[]
    NOT?: eventotramoScalarWhereInput | eventotramoScalarWhereInput[]
    idEventoTramo?: IntFilter<"eventotramo"> | number
    idEvento?: IntFilter<"eventotramo"> | number
    idTramo?: IntFilter<"eventotramo"> | number
    bloqueaPaso?: BoolFilter<"eventotramo"> | boolean
  }

  export type eventosCreateWithoutEventotramoInput = {
    tipo: string
    descripcion?: string | null
    fechainicio: Date | string
    fechafin?: Date | string | null
    severidad?: number
    factorRetraso?: Decimal | DecimalJsLike | number | string | null
  }

  export type eventosUncheckedCreateWithoutEventotramoInput = {
    idEventos?: number
    tipo: string
    descripcion?: string | null
    fechainicio: Date | string
    fechafin?: Date | string | null
    severidad?: number
    factorRetraso?: Decimal | DecimalJsLike | number | string | null
  }

  export type eventosCreateOrConnectWithoutEventotramoInput = {
    where: eventosWhereUniqueInput
    create: XOR<eventosCreateWithoutEventotramoInput, eventosUncheckedCreateWithoutEventotramoInput>
  }

  export type tramorutaCreateWithoutEventotramoInput = {
    distancia_km: Decimal | DecimalJsLike | number | string
    ordenTramo: number
    EstacionFin: estacionesCreateNestedOneWithoutEstacionFinInput
    EstacionInicio: estacionesCreateNestedOneWithoutEstacionInicioInput
    rutas: rutasCreateNestedOneWithoutTramorutaInput
  }

  export type tramorutaUncheckedCreateWithoutEventotramoInput = {
    idTramoRuta?: number
    idRuta: number
    idEstacionInicio: number
    idEstacionFin: number
    distancia_km: Decimal | DecimalJsLike | number | string
    ordenTramo: number
  }

  export type tramorutaCreateOrConnectWithoutEventotramoInput = {
    where: tramorutaWhereUniqueInput
    create: XOR<tramorutaCreateWithoutEventotramoInput, tramorutaUncheckedCreateWithoutEventotramoInput>
  }

  export type eventosUpsertWithoutEventotramoInput = {
    update: XOR<eventosUpdateWithoutEventotramoInput, eventosUncheckedUpdateWithoutEventotramoInput>
    create: XOR<eventosCreateWithoutEventotramoInput, eventosUncheckedCreateWithoutEventotramoInput>
    where?: eventosWhereInput
  }

  export type eventosUpdateToOneWithWhereWithoutEventotramoInput = {
    where?: eventosWhereInput
    data: XOR<eventosUpdateWithoutEventotramoInput, eventosUncheckedUpdateWithoutEventotramoInput>
  }

  export type eventosUpdateWithoutEventotramoInput = {
    tipo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    severidad?: IntFieldUpdateOperationsInput | number
    factorRetraso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type eventosUncheckedUpdateWithoutEventotramoInput = {
    idEventos?: IntFieldUpdateOperationsInput | number
    tipo?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    severidad?: IntFieldUpdateOperationsInput | number
    factorRetraso?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
  }

  export type tramorutaUpsertWithoutEventotramoInput = {
    update: XOR<tramorutaUpdateWithoutEventotramoInput, tramorutaUncheckedUpdateWithoutEventotramoInput>
    create: XOR<tramorutaCreateWithoutEventotramoInput, tramorutaUncheckedCreateWithoutEventotramoInput>
    where?: tramorutaWhereInput
  }

  export type tramorutaUpdateToOneWithWhereWithoutEventotramoInput = {
    where?: tramorutaWhereInput
    data: XOR<tramorutaUpdateWithoutEventotramoInput, tramorutaUncheckedUpdateWithoutEventotramoInput>
  }

  export type tramorutaUpdateWithoutEventotramoInput = {
    distancia_km?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntFieldUpdateOperationsInput | number
    EstacionFin?: estacionesUpdateOneRequiredWithoutEstacionFinNestedInput
    EstacionInicio?: estacionesUpdateOneRequiredWithoutEstacionInicioNestedInput
    rutas?: rutasUpdateOneRequiredWithoutTramorutaNestedInput
  }

  export type tramorutaUncheckedUpdateWithoutEventotramoInput = {
    idTramoRuta?: IntFieldUpdateOperationsInput | number
    idRuta?: IntFieldUpdateOperationsInput | number
    idEstacionInicio?: IntFieldUpdateOperationsInput | number
    idEstacionFin?: IntFieldUpdateOperationsInput | number
    distancia_km?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntFieldUpdateOperationsInput | number
  }

  export type trenesCreateWithoutPosiciontrenInput = {
    Nombre: string
    VelocidadKmh?: number
    Estado?: string
    Avanzando?: boolean
    posiciontren_actual?: posiciontren_actualCreateNestedOneWithoutTrenesInput
    trenruta?: trenrutaCreateNestedManyWithoutTrenesInput
  }

  export type trenesUncheckedCreateWithoutPosiciontrenInput = {
    idTren?: number
    Nombre: string
    VelocidadKmh?: number
    Estado?: string
    Avanzando?: boolean
    posiciontren_actual?: posiciontren_actualUncheckedCreateNestedOneWithoutTrenesInput
    trenruta?: trenrutaUncheckedCreateNestedManyWithoutTrenesInput
  }

  export type trenesCreateOrConnectWithoutPosiciontrenInput = {
    where: trenesWhereUniqueInput
    create: XOR<trenesCreateWithoutPosiciontrenInput, trenesUncheckedCreateWithoutPosiciontrenInput>
  }

  export type trenesUpsertWithoutPosiciontrenInput = {
    update: XOR<trenesUpdateWithoutPosiciontrenInput, trenesUncheckedUpdateWithoutPosiciontrenInput>
    create: XOR<trenesCreateWithoutPosiciontrenInput, trenesUncheckedCreateWithoutPosiciontrenInput>
    where?: trenesWhereInput
  }

  export type trenesUpdateToOneWithWhereWithoutPosiciontrenInput = {
    where?: trenesWhereInput
    data: XOR<trenesUpdateWithoutPosiciontrenInput, trenesUncheckedUpdateWithoutPosiciontrenInput>
  }

  export type trenesUpdateWithoutPosiciontrenInput = {
    Nombre?: StringFieldUpdateOperationsInput | string
    VelocidadKmh?: IntFieldUpdateOperationsInput | number
    Estado?: StringFieldUpdateOperationsInput | string
    Avanzando?: BoolFieldUpdateOperationsInput | boolean
    posiciontren_actual?: posiciontren_actualUpdateOneWithoutTrenesNestedInput
    trenruta?: trenrutaUpdateManyWithoutTrenesNestedInput
  }

  export type trenesUncheckedUpdateWithoutPosiciontrenInput = {
    idTren?: IntFieldUpdateOperationsInput | number
    Nombre?: StringFieldUpdateOperationsInput | string
    VelocidadKmh?: IntFieldUpdateOperationsInput | number
    Estado?: StringFieldUpdateOperationsInput | string
    Avanzando?: BoolFieldUpdateOperationsInput | boolean
    posiciontren_actual?: posiciontren_actualUncheckedUpdateOneWithoutTrenesNestedInput
    trenruta?: trenrutaUncheckedUpdateManyWithoutTrenesNestedInput
  }

  export type trenesCreateWithoutPosiciontren_actualInput = {
    Nombre: string
    VelocidadKmh?: number
    Estado?: string
    Avanzando?: boolean
    posiciontren?: posiciontrenCreateNestedManyWithoutTrenesInput
    trenruta?: trenrutaCreateNestedManyWithoutTrenesInput
  }

  export type trenesUncheckedCreateWithoutPosiciontren_actualInput = {
    idTren?: number
    Nombre: string
    VelocidadKmh?: number
    Estado?: string
    Avanzando?: boolean
    posiciontren?: posiciontrenUncheckedCreateNestedManyWithoutTrenesInput
    trenruta?: trenrutaUncheckedCreateNestedManyWithoutTrenesInput
  }

  export type trenesCreateOrConnectWithoutPosiciontren_actualInput = {
    where: trenesWhereUniqueInput
    create: XOR<trenesCreateWithoutPosiciontren_actualInput, trenesUncheckedCreateWithoutPosiciontren_actualInput>
  }

  export type trenesUpsertWithoutPosiciontren_actualInput = {
    update: XOR<trenesUpdateWithoutPosiciontren_actualInput, trenesUncheckedUpdateWithoutPosiciontren_actualInput>
    create: XOR<trenesCreateWithoutPosiciontren_actualInput, trenesUncheckedCreateWithoutPosiciontren_actualInput>
    where?: trenesWhereInput
  }

  export type trenesUpdateToOneWithWhereWithoutPosiciontren_actualInput = {
    where?: trenesWhereInput
    data: XOR<trenesUpdateWithoutPosiciontren_actualInput, trenesUncheckedUpdateWithoutPosiciontren_actualInput>
  }

  export type trenesUpdateWithoutPosiciontren_actualInput = {
    Nombre?: StringFieldUpdateOperationsInput | string
    VelocidadKmh?: IntFieldUpdateOperationsInput | number
    Estado?: StringFieldUpdateOperationsInput | string
    Avanzando?: BoolFieldUpdateOperationsInput | boolean
    posiciontren?: posiciontrenUpdateManyWithoutTrenesNestedInput
    trenruta?: trenrutaUpdateManyWithoutTrenesNestedInput
  }

  export type trenesUncheckedUpdateWithoutPosiciontren_actualInput = {
    idTren?: IntFieldUpdateOperationsInput | number
    Nombre?: StringFieldUpdateOperationsInput | string
    VelocidadKmh?: IntFieldUpdateOperationsInput | number
    Estado?: StringFieldUpdateOperationsInput | string
    Avanzando?: BoolFieldUpdateOperationsInput | boolean
    posiciontren?: posiciontrenUncheckedUpdateManyWithoutTrenesNestedInput
    trenruta?: trenrutaUncheckedUpdateManyWithoutTrenesNestedInput
  }

  export type usuariosCreateWithoutRolesInput = {
    nombre: string
    email: string
    passwordHash: string
    activo?: boolean
  }

  export type usuariosUncheckedCreateWithoutRolesInput = {
    idUsuarios?: number
    nombre: string
    email: string
    passwordHash: string
    activo?: boolean
  }

  export type usuariosCreateOrConnectWithoutRolesInput = {
    where: usuariosWhereUniqueInput
    create: XOR<usuariosCreateWithoutRolesInput, usuariosUncheckedCreateWithoutRolesInput>
  }

  export type usuariosCreateManyRolesInputEnvelope = {
    data: usuariosCreateManyRolesInput | usuariosCreateManyRolesInput[]
    skipDuplicates?: boolean
  }

  export type usuariosUpsertWithWhereUniqueWithoutRolesInput = {
    where: usuariosWhereUniqueInput
    update: XOR<usuariosUpdateWithoutRolesInput, usuariosUncheckedUpdateWithoutRolesInput>
    create: XOR<usuariosCreateWithoutRolesInput, usuariosUncheckedCreateWithoutRolesInput>
  }

  export type usuariosUpdateWithWhereUniqueWithoutRolesInput = {
    where: usuariosWhereUniqueInput
    data: XOR<usuariosUpdateWithoutRolesInput, usuariosUncheckedUpdateWithoutRolesInput>
  }

  export type usuariosUpdateManyWithWhereWithoutRolesInput = {
    where: usuariosScalarWhereInput
    data: XOR<usuariosUpdateManyMutationInput, usuariosUncheckedUpdateManyWithoutRolesInput>
  }

  export type usuariosScalarWhereInput = {
    AND?: usuariosScalarWhereInput | usuariosScalarWhereInput[]
    OR?: usuariosScalarWhereInput[]
    NOT?: usuariosScalarWhereInput | usuariosScalarWhereInput[]
    idUsuarios?: IntFilter<"usuarios"> | number
    nombre?: StringFilter<"usuarios"> | string
    email?: StringFilter<"usuarios"> | string
    passwordHash?: StringFilter<"usuarios"> | string
    idRol?: IntFilter<"usuarios"> | number
    activo?: BoolFilter<"usuarios"> | boolean
  }

  export type estacionesCreateWithoutRutaestacionInput = {
    NombreEstacion: string
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    Accesible?: boolean
    EstacionFin?: tramorutaCreateNestedManyWithoutEstacionFinInput
    EstacionInicio?: tramorutaCreateNestedManyWithoutEstacionInicioInput
    trenrutaDestino?: trenrutaCreateNestedManyWithoutDestinoPersonalizadoInput
  }

  export type estacionesUncheckedCreateWithoutRutaestacionInput = {
    idEstacion?: number
    NombreEstacion: string
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    Accesible?: boolean
    EstacionFin?: tramorutaUncheckedCreateNestedManyWithoutEstacionFinInput
    EstacionInicio?: tramorutaUncheckedCreateNestedManyWithoutEstacionInicioInput
    trenrutaDestino?: trenrutaUncheckedCreateNestedManyWithoutDestinoPersonalizadoInput
  }

  export type estacionesCreateOrConnectWithoutRutaestacionInput = {
    where: estacionesWhereUniqueInput
    create: XOR<estacionesCreateWithoutRutaestacionInput, estacionesUncheckedCreateWithoutRutaestacionInput>
  }

  export type rutasCreateWithoutRutaestacionInput = {
    NombreRuta: string
    tramoruta?: tramorutaCreateNestedManyWithoutRutasInput
    trenruta?: trenrutaCreateNestedManyWithoutRutasInput
  }

  export type rutasUncheckedCreateWithoutRutaestacionInput = {
    idRutas?: number
    NombreRuta: string
    tramoruta?: tramorutaUncheckedCreateNestedManyWithoutRutasInput
    trenruta?: trenrutaUncheckedCreateNestedManyWithoutRutasInput
  }

  export type rutasCreateOrConnectWithoutRutaestacionInput = {
    where: rutasWhereUniqueInput
    create: XOR<rutasCreateWithoutRutaestacionInput, rutasUncheckedCreateWithoutRutaestacionInput>
  }

  export type estacionesUpsertWithoutRutaestacionInput = {
    update: XOR<estacionesUpdateWithoutRutaestacionInput, estacionesUncheckedUpdateWithoutRutaestacionInput>
    create: XOR<estacionesCreateWithoutRutaestacionInput, estacionesUncheckedCreateWithoutRutaestacionInput>
    where?: estacionesWhereInput
  }

  export type estacionesUpdateToOneWithWhereWithoutRutaestacionInput = {
    where?: estacionesWhereInput
    data: XOR<estacionesUpdateWithoutRutaestacionInput, estacionesUncheckedUpdateWithoutRutaestacionInput>
  }

  export type estacionesUpdateWithoutRutaestacionInput = {
    NombreEstacion?: StringFieldUpdateOperationsInput | string
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Accesible?: BoolFieldUpdateOperationsInput | boolean
    EstacionFin?: tramorutaUpdateManyWithoutEstacionFinNestedInput
    EstacionInicio?: tramorutaUpdateManyWithoutEstacionInicioNestedInput
    trenrutaDestino?: trenrutaUpdateManyWithoutDestinoPersonalizadoNestedInput
  }

  export type estacionesUncheckedUpdateWithoutRutaestacionInput = {
    idEstacion?: IntFieldUpdateOperationsInput | number
    NombreEstacion?: StringFieldUpdateOperationsInput | string
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Accesible?: BoolFieldUpdateOperationsInput | boolean
    EstacionFin?: tramorutaUncheckedUpdateManyWithoutEstacionFinNestedInput
    EstacionInicio?: tramorutaUncheckedUpdateManyWithoutEstacionInicioNestedInput
    trenrutaDestino?: trenrutaUncheckedUpdateManyWithoutDestinoPersonalizadoNestedInput
  }

  export type rutasUpsertWithoutRutaestacionInput = {
    update: XOR<rutasUpdateWithoutRutaestacionInput, rutasUncheckedUpdateWithoutRutaestacionInput>
    create: XOR<rutasCreateWithoutRutaestacionInput, rutasUncheckedCreateWithoutRutaestacionInput>
    where?: rutasWhereInput
  }

  export type rutasUpdateToOneWithWhereWithoutRutaestacionInput = {
    where?: rutasWhereInput
    data: XOR<rutasUpdateWithoutRutaestacionInput, rutasUncheckedUpdateWithoutRutaestacionInput>
  }

  export type rutasUpdateWithoutRutaestacionInput = {
    NombreRuta?: StringFieldUpdateOperationsInput | string
    tramoruta?: tramorutaUpdateManyWithoutRutasNestedInput
    trenruta?: trenrutaUpdateManyWithoutRutasNestedInput
  }

  export type rutasUncheckedUpdateWithoutRutaestacionInput = {
    idRutas?: IntFieldUpdateOperationsInput | number
    NombreRuta?: StringFieldUpdateOperationsInput | string
    tramoruta?: tramorutaUncheckedUpdateManyWithoutRutasNestedInput
    trenruta?: trenrutaUncheckedUpdateManyWithoutRutasNestedInput
  }

  export type rutaestacionCreateWithoutRutasInput = {
    Orden: number
    estaciones: estacionesCreateNestedOneWithoutRutaestacionInput
  }

  export type rutaestacionUncheckedCreateWithoutRutasInput = {
    idRutaEstacion?: number
    idEstacion: number
    Orden: number
  }

  export type rutaestacionCreateOrConnectWithoutRutasInput = {
    where: rutaestacionWhereUniqueInput
    create: XOR<rutaestacionCreateWithoutRutasInput, rutaestacionUncheckedCreateWithoutRutasInput>
  }

  export type rutaestacionCreateManyRutasInputEnvelope = {
    data: rutaestacionCreateManyRutasInput | rutaestacionCreateManyRutasInput[]
    skipDuplicates?: boolean
  }

  export type tramorutaCreateWithoutRutasInput = {
    distancia_km: Decimal | DecimalJsLike | number | string
    ordenTramo: number
    eventotramo?: eventotramoCreateNestedManyWithoutTramorutaInput
    EstacionFin: estacionesCreateNestedOneWithoutEstacionFinInput
    EstacionInicio: estacionesCreateNestedOneWithoutEstacionInicioInput
  }

  export type tramorutaUncheckedCreateWithoutRutasInput = {
    idTramoRuta?: number
    idEstacionInicio: number
    idEstacionFin: number
    distancia_km: Decimal | DecimalJsLike | number | string
    ordenTramo: number
    eventotramo?: eventotramoUncheckedCreateNestedManyWithoutTramorutaInput
  }

  export type tramorutaCreateOrConnectWithoutRutasInput = {
    where: tramorutaWhereUniqueInput
    create: XOR<tramorutaCreateWithoutRutasInput, tramorutaUncheckedCreateWithoutRutasInput>
  }

  export type tramorutaCreateManyRutasInputEnvelope = {
    data: tramorutaCreateManyRutasInput | tramorutaCreateManyRutasInput[]
    skipDuplicates?: boolean
  }

  export type trenrutaCreateWithoutRutasInput = {
    fechainicio: Date | string
    fechafin?: Date | string | null
    sentidoInverso?: boolean
    trenes: trenesCreateNestedOneWithoutTrenrutaInput
    destinoPersonalizado?: estacionesCreateNestedOneWithoutTrenrutaDestinoInput
  }

  export type trenrutaUncheckedCreateWithoutRutasInput = {
    idTrenRuta?: number
    idTren: number
    fechainicio: Date | string
    fechafin?: Date | string | null
    sentidoInverso?: boolean
    destinoPersonalizadoId?: number | null
  }

  export type trenrutaCreateOrConnectWithoutRutasInput = {
    where: trenrutaWhereUniqueInput
    create: XOR<trenrutaCreateWithoutRutasInput, trenrutaUncheckedCreateWithoutRutasInput>
  }

  export type trenrutaCreateManyRutasInputEnvelope = {
    data: trenrutaCreateManyRutasInput | trenrutaCreateManyRutasInput[]
    skipDuplicates?: boolean
  }

  export type rutaestacionUpsertWithWhereUniqueWithoutRutasInput = {
    where: rutaestacionWhereUniqueInput
    update: XOR<rutaestacionUpdateWithoutRutasInput, rutaestacionUncheckedUpdateWithoutRutasInput>
    create: XOR<rutaestacionCreateWithoutRutasInput, rutaestacionUncheckedCreateWithoutRutasInput>
  }

  export type rutaestacionUpdateWithWhereUniqueWithoutRutasInput = {
    where: rutaestacionWhereUniqueInput
    data: XOR<rutaestacionUpdateWithoutRutasInput, rutaestacionUncheckedUpdateWithoutRutasInput>
  }

  export type rutaestacionUpdateManyWithWhereWithoutRutasInput = {
    where: rutaestacionScalarWhereInput
    data: XOR<rutaestacionUpdateManyMutationInput, rutaestacionUncheckedUpdateManyWithoutRutasInput>
  }

  export type tramorutaUpsertWithWhereUniqueWithoutRutasInput = {
    where: tramorutaWhereUniqueInput
    update: XOR<tramorutaUpdateWithoutRutasInput, tramorutaUncheckedUpdateWithoutRutasInput>
    create: XOR<tramorutaCreateWithoutRutasInput, tramorutaUncheckedCreateWithoutRutasInput>
  }

  export type tramorutaUpdateWithWhereUniqueWithoutRutasInput = {
    where: tramorutaWhereUniqueInput
    data: XOR<tramorutaUpdateWithoutRutasInput, tramorutaUncheckedUpdateWithoutRutasInput>
  }

  export type tramorutaUpdateManyWithWhereWithoutRutasInput = {
    where: tramorutaScalarWhereInput
    data: XOR<tramorutaUpdateManyMutationInput, tramorutaUncheckedUpdateManyWithoutRutasInput>
  }

  export type trenrutaUpsertWithWhereUniqueWithoutRutasInput = {
    where: trenrutaWhereUniqueInput
    update: XOR<trenrutaUpdateWithoutRutasInput, trenrutaUncheckedUpdateWithoutRutasInput>
    create: XOR<trenrutaCreateWithoutRutasInput, trenrutaUncheckedCreateWithoutRutasInput>
  }

  export type trenrutaUpdateWithWhereUniqueWithoutRutasInput = {
    where: trenrutaWhereUniqueInput
    data: XOR<trenrutaUpdateWithoutRutasInput, trenrutaUncheckedUpdateWithoutRutasInput>
  }

  export type trenrutaUpdateManyWithWhereWithoutRutasInput = {
    where: trenrutaScalarWhereInput
    data: XOR<trenrutaUpdateManyMutationInput, trenrutaUncheckedUpdateManyWithoutRutasInput>
  }

  export type eventotramoCreateWithoutTramorutaInput = {
    bloqueaPaso?: boolean
    eventos: eventosCreateNestedOneWithoutEventotramoInput
  }

  export type eventotramoUncheckedCreateWithoutTramorutaInput = {
    idEventoTramo?: number
    idEvento: number
    bloqueaPaso?: boolean
  }

  export type eventotramoCreateOrConnectWithoutTramorutaInput = {
    where: eventotramoWhereUniqueInput
    create: XOR<eventotramoCreateWithoutTramorutaInput, eventotramoUncheckedCreateWithoutTramorutaInput>
  }

  export type eventotramoCreateManyTramorutaInputEnvelope = {
    data: eventotramoCreateManyTramorutaInput | eventotramoCreateManyTramorutaInput[]
    skipDuplicates?: boolean
  }

  export type estacionesCreateWithoutEstacionFinInput = {
    NombreEstacion: string
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    Accesible?: boolean
    rutaestacion?: rutaestacionCreateNestedManyWithoutEstacionesInput
    EstacionInicio?: tramorutaCreateNestedManyWithoutEstacionInicioInput
    trenrutaDestino?: trenrutaCreateNestedManyWithoutDestinoPersonalizadoInput
  }

  export type estacionesUncheckedCreateWithoutEstacionFinInput = {
    idEstacion?: number
    NombreEstacion: string
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    Accesible?: boolean
    rutaestacion?: rutaestacionUncheckedCreateNestedManyWithoutEstacionesInput
    EstacionInicio?: tramorutaUncheckedCreateNestedManyWithoutEstacionInicioInput
    trenrutaDestino?: trenrutaUncheckedCreateNestedManyWithoutDestinoPersonalizadoInput
  }

  export type estacionesCreateOrConnectWithoutEstacionFinInput = {
    where: estacionesWhereUniqueInput
    create: XOR<estacionesCreateWithoutEstacionFinInput, estacionesUncheckedCreateWithoutEstacionFinInput>
  }

  export type estacionesCreateWithoutEstacionInicioInput = {
    NombreEstacion: string
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    Accesible?: boolean
    rutaestacion?: rutaestacionCreateNestedManyWithoutEstacionesInput
    EstacionFin?: tramorutaCreateNestedManyWithoutEstacionFinInput
    trenrutaDestino?: trenrutaCreateNestedManyWithoutDestinoPersonalizadoInput
  }

  export type estacionesUncheckedCreateWithoutEstacionInicioInput = {
    idEstacion?: number
    NombreEstacion: string
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    Accesible?: boolean
    rutaestacion?: rutaestacionUncheckedCreateNestedManyWithoutEstacionesInput
    EstacionFin?: tramorutaUncheckedCreateNestedManyWithoutEstacionFinInput
    trenrutaDestino?: trenrutaUncheckedCreateNestedManyWithoutDestinoPersonalizadoInput
  }

  export type estacionesCreateOrConnectWithoutEstacionInicioInput = {
    where: estacionesWhereUniqueInput
    create: XOR<estacionesCreateWithoutEstacionInicioInput, estacionesUncheckedCreateWithoutEstacionInicioInput>
  }

  export type rutasCreateWithoutTramorutaInput = {
    NombreRuta: string
    rutaestacion?: rutaestacionCreateNestedManyWithoutRutasInput
    trenruta?: trenrutaCreateNestedManyWithoutRutasInput
  }

  export type rutasUncheckedCreateWithoutTramorutaInput = {
    idRutas?: number
    NombreRuta: string
    rutaestacion?: rutaestacionUncheckedCreateNestedManyWithoutRutasInput
    trenruta?: trenrutaUncheckedCreateNestedManyWithoutRutasInput
  }

  export type rutasCreateOrConnectWithoutTramorutaInput = {
    where: rutasWhereUniqueInput
    create: XOR<rutasCreateWithoutTramorutaInput, rutasUncheckedCreateWithoutTramorutaInput>
  }

  export type eventotramoUpsertWithWhereUniqueWithoutTramorutaInput = {
    where: eventotramoWhereUniqueInput
    update: XOR<eventotramoUpdateWithoutTramorutaInput, eventotramoUncheckedUpdateWithoutTramorutaInput>
    create: XOR<eventotramoCreateWithoutTramorutaInput, eventotramoUncheckedCreateWithoutTramorutaInput>
  }

  export type eventotramoUpdateWithWhereUniqueWithoutTramorutaInput = {
    where: eventotramoWhereUniqueInput
    data: XOR<eventotramoUpdateWithoutTramorutaInput, eventotramoUncheckedUpdateWithoutTramorutaInput>
  }

  export type eventotramoUpdateManyWithWhereWithoutTramorutaInput = {
    where: eventotramoScalarWhereInput
    data: XOR<eventotramoUpdateManyMutationInput, eventotramoUncheckedUpdateManyWithoutTramorutaInput>
  }

  export type estacionesUpsertWithoutEstacionFinInput = {
    update: XOR<estacionesUpdateWithoutEstacionFinInput, estacionesUncheckedUpdateWithoutEstacionFinInput>
    create: XOR<estacionesCreateWithoutEstacionFinInput, estacionesUncheckedCreateWithoutEstacionFinInput>
    where?: estacionesWhereInput
  }

  export type estacionesUpdateToOneWithWhereWithoutEstacionFinInput = {
    where?: estacionesWhereInput
    data: XOR<estacionesUpdateWithoutEstacionFinInput, estacionesUncheckedUpdateWithoutEstacionFinInput>
  }

  export type estacionesUpdateWithoutEstacionFinInput = {
    NombreEstacion?: StringFieldUpdateOperationsInput | string
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Accesible?: BoolFieldUpdateOperationsInput | boolean
    rutaestacion?: rutaestacionUpdateManyWithoutEstacionesNestedInput
    EstacionInicio?: tramorutaUpdateManyWithoutEstacionInicioNestedInput
    trenrutaDestino?: trenrutaUpdateManyWithoutDestinoPersonalizadoNestedInput
  }

  export type estacionesUncheckedUpdateWithoutEstacionFinInput = {
    idEstacion?: IntFieldUpdateOperationsInput | number
    NombreEstacion?: StringFieldUpdateOperationsInput | string
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Accesible?: BoolFieldUpdateOperationsInput | boolean
    rutaestacion?: rutaestacionUncheckedUpdateManyWithoutEstacionesNestedInput
    EstacionInicio?: tramorutaUncheckedUpdateManyWithoutEstacionInicioNestedInput
    trenrutaDestino?: trenrutaUncheckedUpdateManyWithoutDestinoPersonalizadoNestedInput
  }

  export type estacionesUpsertWithoutEstacionInicioInput = {
    update: XOR<estacionesUpdateWithoutEstacionInicioInput, estacionesUncheckedUpdateWithoutEstacionInicioInput>
    create: XOR<estacionesCreateWithoutEstacionInicioInput, estacionesUncheckedCreateWithoutEstacionInicioInput>
    where?: estacionesWhereInput
  }

  export type estacionesUpdateToOneWithWhereWithoutEstacionInicioInput = {
    where?: estacionesWhereInput
    data: XOR<estacionesUpdateWithoutEstacionInicioInput, estacionesUncheckedUpdateWithoutEstacionInicioInput>
  }

  export type estacionesUpdateWithoutEstacionInicioInput = {
    NombreEstacion?: StringFieldUpdateOperationsInput | string
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Accesible?: BoolFieldUpdateOperationsInput | boolean
    rutaestacion?: rutaestacionUpdateManyWithoutEstacionesNestedInput
    EstacionFin?: tramorutaUpdateManyWithoutEstacionFinNestedInput
    trenrutaDestino?: trenrutaUpdateManyWithoutDestinoPersonalizadoNestedInput
  }

  export type estacionesUncheckedUpdateWithoutEstacionInicioInput = {
    idEstacion?: IntFieldUpdateOperationsInput | number
    NombreEstacion?: StringFieldUpdateOperationsInput | string
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Accesible?: BoolFieldUpdateOperationsInput | boolean
    rutaestacion?: rutaestacionUncheckedUpdateManyWithoutEstacionesNestedInput
    EstacionFin?: tramorutaUncheckedUpdateManyWithoutEstacionFinNestedInput
    trenrutaDestino?: trenrutaUncheckedUpdateManyWithoutDestinoPersonalizadoNestedInput
  }

  export type rutasUpsertWithoutTramorutaInput = {
    update: XOR<rutasUpdateWithoutTramorutaInput, rutasUncheckedUpdateWithoutTramorutaInput>
    create: XOR<rutasCreateWithoutTramorutaInput, rutasUncheckedCreateWithoutTramorutaInput>
    where?: rutasWhereInput
  }

  export type rutasUpdateToOneWithWhereWithoutTramorutaInput = {
    where?: rutasWhereInput
    data: XOR<rutasUpdateWithoutTramorutaInput, rutasUncheckedUpdateWithoutTramorutaInput>
  }

  export type rutasUpdateWithoutTramorutaInput = {
    NombreRuta?: StringFieldUpdateOperationsInput | string
    rutaestacion?: rutaestacionUpdateManyWithoutRutasNestedInput
    trenruta?: trenrutaUpdateManyWithoutRutasNestedInput
  }

  export type rutasUncheckedUpdateWithoutTramorutaInput = {
    idRutas?: IntFieldUpdateOperationsInput | number
    NombreRuta?: StringFieldUpdateOperationsInput | string
    rutaestacion?: rutaestacionUncheckedUpdateManyWithoutRutasNestedInput
    trenruta?: trenrutaUncheckedUpdateManyWithoutRutasNestedInput
  }

  export type posiciontrenCreateWithoutTrenesInput = {
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    TimeStamp: Date | string
    motivo?: string | null
  }

  export type posiciontrenUncheckedCreateWithoutTrenesInput = {
    idPosicion?: number
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    TimeStamp: Date | string
    motivo?: string | null
  }

  export type posiciontrenCreateOrConnectWithoutTrenesInput = {
    where: posiciontrenWhereUniqueInput
    create: XOR<posiciontrenCreateWithoutTrenesInput, posiciontrenUncheckedCreateWithoutTrenesInput>
  }

  export type posiciontrenCreateManyTrenesInputEnvelope = {
    data: posiciontrenCreateManyTrenesInput | posiciontrenCreateManyTrenesInput[]
    skipDuplicates?: boolean
  }

  export type posiciontren_actualCreateWithoutTrenesInput = {
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    progreso: number
    estacionActualId: number
    siguienteEstacionId?: number | null
    updatedAt?: Date | string
  }

  export type posiciontren_actualUncheckedCreateWithoutTrenesInput = {
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    progreso: number
    estacionActualId: number
    siguienteEstacionId?: number | null
    updatedAt?: Date | string
  }

  export type posiciontren_actualCreateOrConnectWithoutTrenesInput = {
    where: posiciontren_actualWhereUniqueInput
    create: XOR<posiciontren_actualCreateWithoutTrenesInput, posiciontren_actualUncheckedCreateWithoutTrenesInput>
  }

  export type trenrutaCreateWithoutTrenesInput = {
    fechainicio: Date | string
    fechafin?: Date | string | null
    sentidoInverso?: boolean
    rutas?: rutasCreateNestedOneWithoutTrenrutaInput
    destinoPersonalizado?: estacionesCreateNestedOneWithoutTrenrutaDestinoInput
  }

  export type trenrutaUncheckedCreateWithoutTrenesInput = {
    idTrenRuta?: number
    idRuta?: number | null
    fechainicio: Date | string
    fechafin?: Date | string | null
    sentidoInverso?: boolean
    destinoPersonalizadoId?: number | null
  }

  export type trenrutaCreateOrConnectWithoutTrenesInput = {
    where: trenrutaWhereUniqueInput
    create: XOR<trenrutaCreateWithoutTrenesInput, trenrutaUncheckedCreateWithoutTrenesInput>
  }

  export type trenrutaCreateManyTrenesInputEnvelope = {
    data: trenrutaCreateManyTrenesInput | trenrutaCreateManyTrenesInput[]
    skipDuplicates?: boolean
  }

  export type posiciontrenUpsertWithWhereUniqueWithoutTrenesInput = {
    where: posiciontrenWhereUniqueInput
    update: XOR<posiciontrenUpdateWithoutTrenesInput, posiciontrenUncheckedUpdateWithoutTrenesInput>
    create: XOR<posiciontrenCreateWithoutTrenesInput, posiciontrenUncheckedCreateWithoutTrenesInput>
  }

  export type posiciontrenUpdateWithWhereUniqueWithoutTrenesInput = {
    where: posiciontrenWhereUniqueInput
    data: XOR<posiciontrenUpdateWithoutTrenesInput, posiciontrenUncheckedUpdateWithoutTrenesInput>
  }

  export type posiciontrenUpdateManyWithWhereWithoutTrenesInput = {
    where: posiciontrenScalarWhereInput
    data: XOR<posiciontrenUpdateManyMutationInput, posiciontrenUncheckedUpdateManyWithoutTrenesInput>
  }

  export type posiciontrenScalarWhereInput = {
    AND?: posiciontrenScalarWhereInput | posiciontrenScalarWhereInput[]
    OR?: posiciontrenScalarWhereInput[]
    NOT?: posiciontrenScalarWhereInput | posiciontrenScalarWhereInput[]
    idPosicion?: IntFilter<"posiciontren"> | number
    idTren?: IntFilter<"posiciontren"> | number
    lat?: DecimalFilter<"posiciontren"> | Decimal | DecimalJsLike | number | string
    lon?: DecimalFilter<"posiciontren"> | Decimal | DecimalJsLike | number | string
    TimeStamp?: DateTimeFilter<"posiciontren"> | Date | string
    motivo?: StringNullableFilter<"posiciontren"> | string | null
  }

  export type posiciontren_actualUpsertWithoutTrenesInput = {
    update: XOR<posiciontren_actualUpdateWithoutTrenesInput, posiciontren_actualUncheckedUpdateWithoutTrenesInput>
    create: XOR<posiciontren_actualCreateWithoutTrenesInput, posiciontren_actualUncheckedCreateWithoutTrenesInput>
    where?: posiciontren_actualWhereInput
  }

  export type posiciontren_actualUpdateToOneWithWhereWithoutTrenesInput = {
    where?: posiciontren_actualWhereInput
    data: XOR<posiciontren_actualUpdateWithoutTrenesInput, posiciontren_actualUncheckedUpdateWithoutTrenesInput>
  }

  export type posiciontren_actualUpdateWithoutTrenesInput = {
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    progreso?: FloatFieldUpdateOperationsInput | number
    estacionActualId?: IntFieldUpdateOperationsInput | number
    siguienteEstacionId?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type posiciontren_actualUncheckedUpdateWithoutTrenesInput = {
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    progreso?: FloatFieldUpdateOperationsInput | number
    estacionActualId?: IntFieldUpdateOperationsInput | number
    siguienteEstacionId?: NullableIntFieldUpdateOperationsInput | number | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type trenrutaUpsertWithWhereUniqueWithoutTrenesInput = {
    where: trenrutaWhereUniqueInput
    update: XOR<trenrutaUpdateWithoutTrenesInput, trenrutaUncheckedUpdateWithoutTrenesInput>
    create: XOR<trenrutaCreateWithoutTrenesInput, trenrutaUncheckedCreateWithoutTrenesInput>
  }

  export type trenrutaUpdateWithWhereUniqueWithoutTrenesInput = {
    where: trenrutaWhereUniqueInput
    data: XOR<trenrutaUpdateWithoutTrenesInput, trenrutaUncheckedUpdateWithoutTrenesInput>
  }

  export type trenrutaUpdateManyWithWhereWithoutTrenesInput = {
    where: trenrutaScalarWhereInput
    data: XOR<trenrutaUpdateManyMutationInput, trenrutaUncheckedUpdateManyWithoutTrenesInput>
  }

  export type rutasCreateWithoutTrenrutaInput = {
    NombreRuta: string
    rutaestacion?: rutaestacionCreateNestedManyWithoutRutasInput
    tramoruta?: tramorutaCreateNestedManyWithoutRutasInput
  }

  export type rutasUncheckedCreateWithoutTrenrutaInput = {
    idRutas?: number
    NombreRuta: string
    rutaestacion?: rutaestacionUncheckedCreateNestedManyWithoutRutasInput
    tramoruta?: tramorutaUncheckedCreateNestedManyWithoutRutasInput
  }

  export type rutasCreateOrConnectWithoutTrenrutaInput = {
    where: rutasWhereUniqueInput
    create: XOR<rutasCreateWithoutTrenrutaInput, rutasUncheckedCreateWithoutTrenrutaInput>
  }

  export type trenesCreateWithoutTrenrutaInput = {
    Nombre: string
    VelocidadKmh?: number
    Estado?: string
    Avanzando?: boolean
    posiciontren?: posiciontrenCreateNestedManyWithoutTrenesInput
    posiciontren_actual?: posiciontren_actualCreateNestedOneWithoutTrenesInput
  }

  export type trenesUncheckedCreateWithoutTrenrutaInput = {
    idTren?: number
    Nombre: string
    VelocidadKmh?: number
    Estado?: string
    Avanzando?: boolean
    posiciontren?: posiciontrenUncheckedCreateNestedManyWithoutTrenesInput
    posiciontren_actual?: posiciontren_actualUncheckedCreateNestedOneWithoutTrenesInput
  }

  export type trenesCreateOrConnectWithoutTrenrutaInput = {
    where: trenesWhereUniqueInput
    create: XOR<trenesCreateWithoutTrenrutaInput, trenesUncheckedCreateWithoutTrenrutaInput>
  }

  export type estacionesCreateWithoutTrenrutaDestinoInput = {
    NombreEstacion: string
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    Accesible?: boolean
    rutaestacion?: rutaestacionCreateNestedManyWithoutEstacionesInput
    EstacionFin?: tramorutaCreateNestedManyWithoutEstacionFinInput
    EstacionInicio?: tramorutaCreateNestedManyWithoutEstacionInicioInput
  }

  export type estacionesUncheckedCreateWithoutTrenrutaDestinoInput = {
    idEstacion?: number
    NombreEstacion: string
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    Accesible?: boolean
    rutaestacion?: rutaestacionUncheckedCreateNestedManyWithoutEstacionesInput
    EstacionFin?: tramorutaUncheckedCreateNestedManyWithoutEstacionFinInput
    EstacionInicio?: tramorutaUncheckedCreateNestedManyWithoutEstacionInicioInput
  }

  export type estacionesCreateOrConnectWithoutTrenrutaDestinoInput = {
    where: estacionesWhereUniqueInput
    create: XOR<estacionesCreateWithoutTrenrutaDestinoInput, estacionesUncheckedCreateWithoutTrenrutaDestinoInput>
  }

  export type rutasUpsertWithoutTrenrutaInput = {
    update: XOR<rutasUpdateWithoutTrenrutaInput, rutasUncheckedUpdateWithoutTrenrutaInput>
    create: XOR<rutasCreateWithoutTrenrutaInput, rutasUncheckedCreateWithoutTrenrutaInput>
    where?: rutasWhereInput
  }

  export type rutasUpdateToOneWithWhereWithoutTrenrutaInput = {
    where?: rutasWhereInput
    data: XOR<rutasUpdateWithoutTrenrutaInput, rutasUncheckedUpdateWithoutTrenrutaInput>
  }

  export type rutasUpdateWithoutTrenrutaInput = {
    NombreRuta?: StringFieldUpdateOperationsInput | string
    rutaestacion?: rutaestacionUpdateManyWithoutRutasNestedInput
    tramoruta?: tramorutaUpdateManyWithoutRutasNestedInput
  }

  export type rutasUncheckedUpdateWithoutTrenrutaInput = {
    idRutas?: IntFieldUpdateOperationsInput | number
    NombreRuta?: StringFieldUpdateOperationsInput | string
    rutaestacion?: rutaestacionUncheckedUpdateManyWithoutRutasNestedInput
    tramoruta?: tramorutaUncheckedUpdateManyWithoutRutasNestedInput
  }

  export type trenesUpsertWithoutTrenrutaInput = {
    update: XOR<trenesUpdateWithoutTrenrutaInput, trenesUncheckedUpdateWithoutTrenrutaInput>
    create: XOR<trenesCreateWithoutTrenrutaInput, trenesUncheckedCreateWithoutTrenrutaInput>
    where?: trenesWhereInput
  }

  export type trenesUpdateToOneWithWhereWithoutTrenrutaInput = {
    where?: trenesWhereInput
    data: XOR<trenesUpdateWithoutTrenrutaInput, trenesUncheckedUpdateWithoutTrenrutaInput>
  }

  export type trenesUpdateWithoutTrenrutaInput = {
    Nombre?: StringFieldUpdateOperationsInput | string
    VelocidadKmh?: IntFieldUpdateOperationsInput | number
    Estado?: StringFieldUpdateOperationsInput | string
    Avanzando?: BoolFieldUpdateOperationsInput | boolean
    posiciontren?: posiciontrenUpdateManyWithoutTrenesNestedInput
    posiciontren_actual?: posiciontren_actualUpdateOneWithoutTrenesNestedInput
  }

  export type trenesUncheckedUpdateWithoutTrenrutaInput = {
    idTren?: IntFieldUpdateOperationsInput | number
    Nombre?: StringFieldUpdateOperationsInput | string
    VelocidadKmh?: IntFieldUpdateOperationsInput | number
    Estado?: StringFieldUpdateOperationsInput | string
    Avanzando?: BoolFieldUpdateOperationsInput | boolean
    posiciontren?: posiciontrenUncheckedUpdateManyWithoutTrenesNestedInput
    posiciontren_actual?: posiciontren_actualUncheckedUpdateOneWithoutTrenesNestedInput
  }

  export type estacionesUpsertWithoutTrenrutaDestinoInput = {
    update: XOR<estacionesUpdateWithoutTrenrutaDestinoInput, estacionesUncheckedUpdateWithoutTrenrutaDestinoInput>
    create: XOR<estacionesCreateWithoutTrenrutaDestinoInput, estacionesUncheckedCreateWithoutTrenrutaDestinoInput>
    where?: estacionesWhereInput
  }

  export type estacionesUpdateToOneWithWhereWithoutTrenrutaDestinoInput = {
    where?: estacionesWhereInput
    data: XOR<estacionesUpdateWithoutTrenrutaDestinoInput, estacionesUncheckedUpdateWithoutTrenrutaDestinoInput>
  }

  export type estacionesUpdateWithoutTrenrutaDestinoInput = {
    NombreEstacion?: StringFieldUpdateOperationsInput | string
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Accesible?: BoolFieldUpdateOperationsInput | boolean
    rutaestacion?: rutaestacionUpdateManyWithoutEstacionesNestedInput
    EstacionFin?: tramorutaUpdateManyWithoutEstacionFinNestedInput
    EstacionInicio?: tramorutaUpdateManyWithoutEstacionInicioNestedInput
  }

  export type estacionesUncheckedUpdateWithoutTrenrutaDestinoInput = {
    idEstacion?: IntFieldUpdateOperationsInput | number
    NombreEstacion?: StringFieldUpdateOperationsInput | string
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    Accesible?: BoolFieldUpdateOperationsInput | boolean
    rutaestacion?: rutaestacionUncheckedUpdateManyWithoutEstacionesNestedInput
    EstacionFin?: tramorutaUncheckedUpdateManyWithoutEstacionFinNestedInput
    EstacionInicio?: tramorutaUncheckedUpdateManyWithoutEstacionInicioNestedInput
  }

  export type rolesCreateWithoutUsuariosInput = {
    NombreRol: string
  }

  export type rolesUncheckedCreateWithoutUsuariosInput = {
    idRoles?: number
    NombreRol: string
  }

  export type rolesCreateOrConnectWithoutUsuariosInput = {
    where: rolesWhereUniqueInput
    create: XOR<rolesCreateWithoutUsuariosInput, rolesUncheckedCreateWithoutUsuariosInput>
  }

  export type rolesUpsertWithoutUsuariosInput = {
    update: XOR<rolesUpdateWithoutUsuariosInput, rolesUncheckedUpdateWithoutUsuariosInput>
    create: XOR<rolesCreateWithoutUsuariosInput, rolesUncheckedCreateWithoutUsuariosInput>
    where?: rolesWhereInput
  }

  export type rolesUpdateToOneWithWhereWithoutUsuariosInput = {
    where?: rolesWhereInput
    data: XOR<rolesUpdateWithoutUsuariosInput, rolesUncheckedUpdateWithoutUsuariosInput>
  }

  export type rolesUpdateWithoutUsuariosInput = {
    NombreRol?: StringFieldUpdateOperationsInput | string
  }

  export type rolesUncheckedUpdateWithoutUsuariosInput = {
    idRoles?: IntFieldUpdateOperationsInput | number
    NombreRol?: StringFieldUpdateOperationsInput | string
  }

  export type rutaestacionCreateManyEstacionesInput = {
    idRutaEstacion?: number
    idRuta: number
    Orden: number
  }

  export type tramorutaCreateManyEstacionFinInput = {
    idTramoRuta?: number
    idRuta: number
    idEstacionInicio: number
    distancia_km: Decimal | DecimalJsLike | number | string
    ordenTramo: number
  }

  export type tramorutaCreateManyEstacionInicioInput = {
    idTramoRuta?: number
    idRuta: number
    idEstacionFin: number
    distancia_km: Decimal | DecimalJsLike | number | string
    ordenTramo: number
  }

  export type trenrutaCreateManyDestinoPersonalizadoInput = {
    idTrenRuta?: number
    idTren: number
    idRuta?: number | null
    fechainicio: Date | string
    fechafin?: Date | string | null
    sentidoInverso?: boolean
  }

  export type rutaestacionUpdateWithoutEstacionesInput = {
    Orden?: IntFieldUpdateOperationsInput | number
    rutas?: rutasUpdateOneRequiredWithoutRutaestacionNestedInput
  }

  export type rutaestacionUncheckedUpdateWithoutEstacionesInput = {
    idRutaEstacion?: IntFieldUpdateOperationsInput | number
    idRuta?: IntFieldUpdateOperationsInput | number
    Orden?: IntFieldUpdateOperationsInput | number
  }

  export type rutaestacionUncheckedUpdateManyWithoutEstacionesInput = {
    idRutaEstacion?: IntFieldUpdateOperationsInput | number
    idRuta?: IntFieldUpdateOperationsInput | number
    Orden?: IntFieldUpdateOperationsInput | number
  }

  export type tramorutaUpdateWithoutEstacionFinInput = {
    distancia_km?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntFieldUpdateOperationsInput | number
    eventotramo?: eventotramoUpdateManyWithoutTramorutaNestedInput
    EstacionInicio?: estacionesUpdateOneRequiredWithoutEstacionInicioNestedInput
    rutas?: rutasUpdateOneRequiredWithoutTramorutaNestedInput
  }

  export type tramorutaUncheckedUpdateWithoutEstacionFinInput = {
    idTramoRuta?: IntFieldUpdateOperationsInput | number
    idRuta?: IntFieldUpdateOperationsInput | number
    idEstacionInicio?: IntFieldUpdateOperationsInput | number
    distancia_km?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntFieldUpdateOperationsInput | number
    eventotramo?: eventotramoUncheckedUpdateManyWithoutTramorutaNestedInput
  }

  export type tramorutaUncheckedUpdateManyWithoutEstacionFinInput = {
    idTramoRuta?: IntFieldUpdateOperationsInput | number
    idRuta?: IntFieldUpdateOperationsInput | number
    idEstacionInicio?: IntFieldUpdateOperationsInput | number
    distancia_km?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntFieldUpdateOperationsInput | number
  }

  export type tramorutaUpdateWithoutEstacionInicioInput = {
    distancia_km?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntFieldUpdateOperationsInput | number
    eventotramo?: eventotramoUpdateManyWithoutTramorutaNestedInput
    EstacionFin?: estacionesUpdateOneRequiredWithoutEstacionFinNestedInput
    rutas?: rutasUpdateOneRequiredWithoutTramorutaNestedInput
  }

  export type tramorutaUncheckedUpdateWithoutEstacionInicioInput = {
    idTramoRuta?: IntFieldUpdateOperationsInput | number
    idRuta?: IntFieldUpdateOperationsInput | number
    idEstacionFin?: IntFieldUpdateOperationsInput | number
    distancia_km?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntFieldUpdateOperationsInput | number
    eventotramo?: eventotramoUncheckedUpdateManyWithoutTramorutaNestedInput
  }

  export type tramorutaUncheckedUpdateManyWithoutEstacionInicioInput = {
    idTramoRuta?: IntFieldUpdateOperationsInput | number
    idRuta?: IntFieldUpdateOperationsInput | number
    idEstacionFin?: IntFieldUpdateOperationsInput | number
    distancia_km?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntFieldUpdateOperationsInput | number
  }

  export type trenrutaUpdateWithoutDestinoPersonalizadoInput = {
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentidoInverso?: BoolFieldUpdateOperationsInput | boolean
    rutas?: rutasUpdateOneWithoutTrenrutaNestedInput
    trenes?: trenesUpdateOneRequiredWithoutTrenrutaNestedInput
  }

  export type trenrutaUncheckedUpdateWithoutDestinoPersonalizadoInput = {
    idTrenRuta?: IntFieldUpdateOperationsInput | number
    idTren?: IntFieldUpdateOperationsInput | number
    idRuta?: NullableIntFieldUpdateOperationsInput | number | null
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentidoInverso?: BoolFieldUpdateOperationsInput | boolean
  }

  export type trenrutaUncheckedUpdateManyWithoutDestinoPersonalizadoInput = {
    idTrenRuta?: IntFieldUpdateOperationsInput | number
    idTren?: IntFieldUpdateOperationsInput | number
    idRuta?: NullableIntFieldUpdateOperationsInput | number | null
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentidoInverso?: BoolFieldUpdateOperationsInput | boolean
  }

  export type eventotramoCreateManyEventosInput = {
    idEventoTramo?: number
    idTramo: number
    bloqueaPaso?: boolean
  }

  export type eventotramoUpdateWithoutEventosInput = {
    bloqueaPaso?: BoolFieldUpdateOperationsInput | boolean
    tramoruta?: tramorutaUpdateOneRequiredWithoutEventotramoNestedInput
  }

  export type eventotramoUncheckedUpdateWithoutEventosInput = {
    idEventoTramo?: IntFieldUpdateOperationsInput | number
    idTramo?: IntFieldUpdateOperationsInput | number
    bloqueaPaso?: BoolFieldUpdateOperationsInput | boolean
  }

  export type eventotramoUncheckedUpdateManyWithoutEventosInput = {
    idEventoTramo?: IntFieldUpdateOperationsInput | number
    idTramo?: IntFieldUpdateOperationsInput | number
    bloqueaPaso?: BoolFieldUpdateOperationsInput | boolean
  }

  export type usuariosCreateManyRolesInput = {
    idUsuarios?: number
    nombre: string
    email: string
    passwordHash: string
    activo?: boolean
  }

  export type usuariosUpdateWithoutRolesInput = {
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
  }

  export type usuariosUncheckedUpdateWithoutRolesInput = {
    idUsuarios?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
  }

  export type usuariosUncheckedUpdateManyWithoutRolesInput = {
    idUsuarios?: IntFieldUpdateOperationsInput | number
    nombre?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    activo?: BoolFieldUpdateOperationsInput | boolean
  }

  export type rutaestacionCreateManyRutasInput = {
    idRutaEstacion?: number
    idEstacion: number
    Orden: number
  }

  export type tramorutaCreateManyRutasInput = {
    idTramoRuta?: number
    idEstacionInicio: number
    idEstacionFin: number
    distancia_km: Decimal | DecimalJsLike | number | string
    ordenTramo: number
  }

  export type trenrutaCreateManyRutasInput = {
    idTrenRuta?: number
    idTren: number
    fechainicio: Date | string
    fechafin?: Date | string | null
    sentidoInverso?: boolean
    destinoPersonalizadoId?: number | null
  }

  export type rutaestacionUpdateWithoutRutasInput = {
    Orden?: IntFieldUpdateOperationsInput | number
    estaciones?: estacionesUpdateOneRequiredWithoutRutaestacionNestedInput
  }

  export type rutaestacionUncheckedUpdateWithoutRutasInput = {
    idRutaEstacion?: IntFieldUpdateOperationsInput | number
    idEstacion?: IntFieldUpdateOperationsInput | number
    Orden?: IntFieldUpdateOperationsInput | number
  }

  export type rutaestacionUncheckedUpdateManyWithoutRutasInput = {
    idRutaEstacion?: IntFieldUpdateOperationsInput | number
    idEstacion?: IntFieldUpdateOperationsInput | number
    Orden?: IntFieldUpdateOperationsInput | number
  }

  export type tramorutaUpdateWithoutRutasInput = {
    distancia_km?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntFieldUpdateOperationsInput | number
    eventotramo?: eventotramoUpdateManyWithoutTramorutaNestedInput
    EstacionFin?: estacionesUpdateOneRequiredWithoutEstacionFinNestedInput
    EstacionInicio?: estacionesUpdateOneRequiredWithoutEstacionInicioNestedInput
  }

  export type tramorutaUncheckedUpdateWithoutRutasInput = {
    idTramoRuta?: IntFieldUpdateOperationsInput | number
    idEstacionInicio?: IntFieldUpdateOperationsInput | number
    idEstacionFin?: IntFieldUpdateOperationsInput | number
    distancia_km?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntFieldUpdateOperationsInput | number
    eventotramo?: eventotramoUncheckedUpdateManyWithoutTramorutaNestedInput
  }

  export type tramorutaUncheckedUpdateManyWithoutRutasInput = {
    idTramoRuta?: IntFieldUpdateOperationsInput | number
    idEstacionInicio?: IntFieldUpdateOperationsInput | number
    idEstacionFin?: IntFieldUpdateOperationsInput | number
    distancia_km?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    ordenTramo?: IntFieldUpdateOperationsInput | number
  }

  export type trenrutaUpdateWithoutRutasInput = {
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentidoInverso?: BoolFieldUpdateOperationsInput | boolean
    trenes?: trenesUpdateOneRequiredWithoutTrenrutaNestedInput
    destinoPersonalizado?: estacionesUpdateOneWithoutTrenrutaDestinoNestedInput
  }

  export type trenrutaUncheckedUpdateWithoutRutasInput = {
    idTrenRuta?: IntFieldUpdateOperationsInput | number
    idTren?: IntFieldUpdateOperationsInput | number
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentidoInverso?: BoolFieldUpdateOperationsInput | boolean
    destinoPersonalizadoId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type trenrutaUncheckedUpdateManyWithoutRutasInput = {
    idTrenRuta?: IntFieldUpdateOperationsInput | number
    idTren?: IntFieldUpdateOperationsInput | number
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentidoInverso?: BoolFieldUpdateOperationsInput | boolean
    destinoPersonalizadoId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type eventotramoCreateManyTramorutaInput = {
    idEventoTramo?: number
    idEvento: number
    bloqueaPaso?: boolean
  }

  export type eventotramoUpdateWithoutTramorutaInput = {
    bloqueaPaso?: BoolFieldUpdateOperationsInput | boolean
    eventos?: eventosUpdateOneRequiredWithoutEventotramoNestedInput
  }

  export type eventotramoUncheckedUpdateWithoutTramorutaInput = {
    idEventoTramo?: IntFieldUpdateOperationsInput | number
    idEvento?: IntFieldUpdateOperationsInput | number
    bloqueaPaso?: BoolFieldUpdateOperationsInput | boolean
  }

  export type eventotramoUncheckedUpdateManyWithoutTramorutaInput = {
    idEventoTramo?: IntFieldUpdateOperationsInput | number
    idEvento?: IntFieldUpdateOperationsInput | number
    bloqueaPaso?: BoolFieldUpdateOperationsInput | boolean
  }

  export type posiciontrenCreateManyTrenesInput = {
    idPosicion?: number
    lat: Decimal | DecimalJsLike | number | string
    lon: Decimal | DecimalJsLike | number | string
    TimeStamp: Date | string
    motivo?: string | null
  }

  export type trenrutaCreateManyTrenesInput = {
    idTrenRuta?: number
    idRuta?: number | null
    fechainicio: Date | string
    fechafin?: Date | string | null
    sentidoInverso?: boolean
    destinoPersonalizadoId?: number | null
  }

  export type posiciontrenUpdateWithoutTrenesInput = {
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    TimeStamp?: DateTimeFieldUpdateOperationsInput | Date | string
    motivo?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type posiciontrenUncheckedUpdateWithoutTrenesInput = {
    idPosicion?: IntFieldUpdateOperationsInput | number
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    TimeStamp?: DateTimeFieldUpdateOperationsInput | Date | string
    motivo?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type posiciontrenUncheckedUpdateManyWithoutTrenesInput = {
    idPosicion?: IntFieldUpdateOperationsInput | number
    lat?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    lon?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    TimeStamp?: DateTimeFieldUpdateOperationsInput | Date | string
    motivo?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type trenrutaUpdateWithoutTrenesInput = {
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentidoInverso?: BoolFieldUpdateOperationsInput | boolean
    rutas?: rutasUpdateOneWithoutTrenrutaNestedInput
    destinoPersonalizado?: estacionesUpdateOneWithoutTrenrutaDestinoNestedInput
  }

  export type trenrutaUncheckedUpdateWithoutTrenesInput = {
    idTrenRuta?: IntFieldUpdateOperationsInput | number
    idRuta?: NullableIntFieldUpdateOperationsInput | number | null
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentidoInverso?: BoolFieldUpdateOperationsInput | boolean
    destinoPersonalizadoId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type trenrutaUncheckedUpdateManyWithoutTrenesInput = {
    idTrenRuta?: IntFieldUpdateOperationsInput | number
    idRuta?: NullableIntFieldUpdateOperationsInput | number | null
    fechainicio?: DateTimeFieldUpdateOperationsInput | Date | string
    fechafin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    sentidoInverso?: BoolFieldUpdateOperationsInput | boolean
    destinoPersonalizadoId?: NullableIntFieldUpdateOperationsInput | number | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}