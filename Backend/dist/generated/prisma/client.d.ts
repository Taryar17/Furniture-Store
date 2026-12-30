import * as runtime from "@prisma/client/runtime/client";
import * as $Class from "./internal/class";
import * as Prisma from "./internal/prismaNamespace";
export * as $Enums from './enums';
export * from "./enums";
/**
 * ## Prisma Client
 *
 * Type-safe database client for TypeScript
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Categories
 * const categories = await prisma.category.findMany()
 * ```
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export declare const PrismaClient: $Class.PrismaClientConstructor;
export type PrismaClient<LogOpts extends Prisma.LogLevel = never, OmitOpts extends Prisma.PrismaClientOptions["omit"] = Prisma.PrismaClientOptions["omit"], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = $Class.PrismaClient<LogOpts, OmitOpts, ExtArgs>;
export { Prisma };
/**
 * Model Category
 *
 */
export type Category = Prisma.CategoryModel;
/**
 * Model Type
 *
 */
export type Type = Prisma.TypeModel;
/**
 * Model User
 *
 */
export type User = Prisma.UserModel;
/**
 * Model Post
 *
 */
export type Post = Prisma.PostModel;
/**
 * Model Product
 *
 */
export type Product = Prisma.ProductModel;
/**
 * Model image
 *
 */
export type image = Prisma.imageModel;
/**
 * Model Tag
 *
 */
export type Tag = Prisma.TagModel;
/**
 * Model Taggable
 *
 */
export type Taggable = Prisma.TaggableModel;
/**
 * Model Order
 *
 */
export type Order = Prisma.OrderModel;
/**
 * Model ProductsOnOrder
 *
 */
export type ProductsOnOrder = Prisma.ProductsOnOrderModel;
/**
 * Model Otp
 *
 */
export type Otp = Prisma.OtpModel;
//# sourceMappingURL=client.d.ts.map