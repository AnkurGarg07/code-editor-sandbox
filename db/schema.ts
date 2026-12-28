import {
  pgTable,
  pgEnum,
  text,
  timestamp,
  integer,
  primaryKey,
  uuid,
  json,
} from "drizzle-orm/pg-core";

import { relations } from "drizzle-orm";
import { id } from "date-fns/locale";

// ==========================================
// ENUMS
// ==========================================

// User roles
export const userRoleEnum = pgEnum("user_role", ["free", "premium", "admin"]);

// Subscription status
export const subscriptionStatusEnum = pgEnum("subscription_status", [
  "inactive",
  "active",
  "cancelled",
  "expired",
  "past_due",
]);

// Playground templates
export const templateEnum = pgEnum("template", [
  "REACT",
  "VUE",
  "ANGULAR",
  "EXPRESS",
  "HONO",
  "NEXTJS",
]);

// ==========================================
// USERS TABLE
// ==========================================

export const users = pgTable("user", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name").notNull(),

  email: text("email").unique().notNull(),

  emailVerified: timestamp("emailVerified", {
    mode: "date",
  }),

  image: text("image"),

  // RBAC
  role: userRoleEnum("role").default("free").notNull(),

  // Subscription information
  subscriptionStatus: subscriptionStatusEnum("subscription_status")
    .default("inactive")
    .notNull(),

  subscriptionExpiresAt: timestamp("subscription_expires_at", {
    mode: "date",
  }),

  createdAt: timestamp("created_at").defaultNow().notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

// ==========================================
// OAUTH ACCOUNTS TABLE
// ==========================================

export const accounts = pgTable(
  "account",
  {
    userId: text("userId")
      .notNull()
      .references(() => users.id, {
        onDelete: "cascade",
      }),

    type: text("type").notNull(),

    provider: text("provider").notNull(),

    providerAccountId: text("providerAccountId").notNull(),

    refresh_token: text("refresh_token"),

    access_token: text("access_token"),

    expires_at: integer("expires_at"),

    token_type: text("token_type"),

    scope: text("scope"),

    id_token: text("id_token"),

    session_state: text("session_state"),
  },
  (table) => [
    primaryKey({
      columns: [table.provider, table.providerAccountId],
    }),
  ],
);

// ==========================================
// PLAYGROUND TABLE
// ==========================================

export const playground = pgTable("playground", {
  id: uuid("id").primaryKey().defaultRandom(),

  name: text("name").notNull(),

  description: text("description"),

  template: templateEnum("template").notNull(),

  userId: text("userId")
  .notNull()
  .references(() => users.id, {
    onDelete: "cascade",
  }),

  createdAt: timestamp("created_at").defaultNow().notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

// ==========================================
// STAR MARKS TABLE
// ==========================================

export const starMark = pgTable(
  "star_mark",
  {
    userId: text("userId")
      .notNull()
      .references(() => users.id, {
        onDelete: "cascade",
      }),

    playgroundId: uuid("playgroundId")
      .notNull()
      .references(() => playground.id, {
        onDelete: "cascade",
      }),

    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    primaryKey({
      columns: [table.userId, table.playgroundId],
    }),
  ],
);
export const templateFile = pgTable("template_file", {
  id: uuid("id").primaryKey().defaultRandom(),

  content: json("content").notNull(),

  playgroundId: uuid("playgroundId")
    .notNull()
    .unique()
    .references(() => playground.id, {
      onDelete: "cascade",
    }),

  createdAt: timestamp("created_at").defaultNow().notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});
// ==========================================
// RELATIONS
// ==========================================

// User relations
export const usersRelations = relations(users, ({ many }) => ({
  accounts: many(accounts),
  playgrounds: many(playground),
  starMarks: many(starMark),
}));

// Account relations
export const accountsRelations = relations(accounts, ({ one }) => ({
  user: one(users, {
    fields: [accounts.userId],
    references: [users.id],
  }),
}));

// Playground relations
export const playgroundRelations = relations(playground, ({ one, many }) => ({
  user: one(users, {
    fields: [playground.userId],
    references: [users.id],
  }),

  starMarks: many(starMark),

  templateFile: one(templateFile),
}));

export const templateFileRelations = relations(templateFile, ({ one }) => ({
  playground: one(playground, {
    fields: [templateFile.playgroundId],
    references: [playground.id],
  }),
}));

// Star mark relations
export const starMarkRelations = relations(starMark, ({ one }) => ({
  user: one(users, {
    fields: [starMark.userId],
    references: [users.id],
  }),
  playground: one(playground, {
    fields: [starMark.playgroundId],
    references: [playground.id],
  }),
}));
