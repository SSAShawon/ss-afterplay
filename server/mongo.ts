import { MongoClient, type Db } from "mongodb";

declare global {
  // eslint-disable-next-line no-var
  var __ssAfterplayMongo: { client: MongoClient; promise: Promise<MongoClient> } | undefined;
}

export async function getDatabase(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not configured.");
  if (!globalThis.__ssAfterplayMongo) {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });
    globalThis.__ssAfterplayMongo = { client, promise: client.connect() };
  }
  const client = await globalThis.__ssAfterplayMongo.promise;
  return client.db(process.env.MONGODB_DB || "ss_afterplay");
}
