import { MongoClient, type Collection } from "mongodb";

type ClickDoc = { _id: string; count: number };

// 개발 중 핫 리로드나 서버리스 재사용 시 연결이 계속 늘어나지 않도록 전역에 보관합니다.
const globalForMongo = globalThis as unknown as { mongoClient?: Promise<MongoClient> };

export function isDbConfigured() {
  return Boolean(process.env.MONGODB_URI);
}

export async function getClicksCollection(): Promise<Collection<ClickDoc>> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");

  if (!globalForMongo.mongoClient) {
    // async 함수로 감싸 잘못된 연결 문자열 오류도 아래 catch에서 처리합니다.
    globalForMongo.mongoClient = (async () =>
      new MongoClient(uri, { serverSelectionTimeoutMS: 5000 }).connect())().catch((error) => {
      globalForMongo.mongoClient = undefined; // 다음 요청에서 다시 시도
      throw error;
    });
  }

  const client = await globalForMongo.mongoClient;
  return client.db(process.env.MONGODB_DB || "linknamu").collection<ClickDoc>("clicks");
}
