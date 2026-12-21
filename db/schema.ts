import {
  pgTable,
  pgEnum,
  text,
  timestamp,
  integer,
  primaryKey,
} from "drizzle-orm/pg-core";

import { relations } from "drizzle-orm";

// User roles
export const userRoleEnum = pgEnum("user_role", [
  "free",
  "premium",
  "admin",
]);

// Users table
export const users = pgTable("user", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),

  name: text("name"),

  email: text("email").unique(),

  emailVerified: timestamp("emailVerified", {
    mode: "date",
  }),

  image: text("image"),

  // RBAC role
  role: userRoleEnum("role").default("free").notNull(),

  // Premium subscription information
  subscriptionStatus: text("subscription_status")
    .default("inactive")
    .notNull(),

  subscriptionExpiresAt: timestamp("subscription_expires_at", {
    mode: "date",
  }),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull(),
});

// OAuth accounts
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
      columns: [
        table.provider,
        table.providerAccountId,
      ],
    }),
  ],
);

// Database sessions
export const sessions = pgTable("session", {
  sessionToken: text("sessionToken").primaryKey(),

  userId: text("userId")
    .notNull()
    .references(() => users.id, {
      onDelete: "cascade",
    }),

  expires: timestamp("expires", {
    mode: "date",
  }).notNull(),
});

// Verification tokens
export const verificationTokens = pgTable(
  "verificationToken",
  {
    identifier: text("identifier").notNull(),

    token: text("token").notNull(),

    expires: timestamp("expires", {
      mode: "date",
    }).notNull(),
  },
  (table) => [
    primaryKey({
      columns: [
        table.identifier,
        table.token,
      ],
    }),
  ],
);

// User relations
export const usersRelations = relations(users, ({ many }) => ({
  accounts: many(accounts),
  sessions: many(sessions),
}));

// Account relations
export const accountsRelations = relations(accounts, ({ one }) => ({
  user: one(users, {
    fields: [accounts.userId],
    references: [users.id],
  }),
}));