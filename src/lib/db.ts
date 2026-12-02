import { MongoClient } from "mongodb";

// Optional DNS override for SRV lookups lives in src/instrumentation.ts.
const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME;
if (!uri || !dbName) throw new Error("MONGODB_URI and DB_NAME must be set");

// Reuse one client across hot reloads in development.
const globalForMongo = globalThis as unknown as { mongoClient?: MongoClient };
export const mongoClient = globalForMongo.mongoClient ?? new MongoClient(uri);
if (process.env.NODE_ENV !== "production") globalForMongo.mongoClient = mongoClient;

export const db = mongoClient.db(dbName);
