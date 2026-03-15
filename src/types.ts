import type { AnyColumn, Table, Relations } from 'drizzle-orm';
import type { ForeignKey, Index, PgEnum, PrimaryKey, UniqueConstraint, Check, PgColumn, AnyPgColumn } from 'drizzle-orm/pg-core';
import type { AnyMySqlColumn, MySqlColumn } from 'drizzle-orm/mysql-core'
import type {
  AnyInlineForeignKeys,
  TableName,
  Schema as SchemaSymbol,
  ExtraConfigBuilder,
  ExtraConfigColumns
} from './symbols';
import { AnySQLiteColumn, SQLiteColumn } from 'drizzle-orm/sqlite-core';

export type AnyTable = Table['_']['columns'] & {
  [AnyInlineForeignKeys]: ForeignKey[];
  [TableName]: string;
  [SchemaSymbol]: string | undefined;
  [ExtraConfigBuilder]:
    | ((self: Record<string, AnyDialectColumn>) => Record<string, AnyBuilder>)
    | undefined;
  [ExtraConfigColumns]: Record<string, AnyDialectColumn> | undefined;
};

export type AnyDialectColumn = AnyColumn | AnyMySqlColumn | AnySQLiteColumn | AnyPgColumn;

export type AnyBuilder = {
  build: (table: AnyTable) => UniqueConstraint | PrimaryKey | ForeignKey | Index | Check;
};
export type Options<Schema> = {
  schema: Schema;
  out?: string;
  relational?: boolean;
};

type Schema<DialectTypes = NonNullable<unknown>> = Record<
  string,
  DialectTypes | Relations | AnyTable | Table
>;
export type AnySchema = Schema;
export type PgSchema = Schema<PgEnum<[string, ...string[]]>>;
export type MySqlSchema = Schema;
export type SQLiteSchema = Schema;
