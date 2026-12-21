import { getMongoClient } from "@/lib/mongodb";
import { profile } from "@/lib/profile";

const validIds = new Set(profile.links.map((link) => link.id));

function getCollection(client: Awaited<ReturnType<typeof getMongoClient>>) {
  return client!.db(process.env.MONGODB_DB ?? "linknamu").collection<{
    _id: string;
    count: number;
    updatedAt: Date;
  }>("clicks");
}

// 링크 클릭 1회 기록
export async function POST(request: Request) {
  let linkId: unknown;
  try {
    ({ linkId } = await request.json());
  } catch {
    return Response.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  if (typeof linkId !== "string" || !validIds.has(linkId)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  const clientPromise = getMongoClient();
  if (!clientPromise) {
    return Response.json({ error: "MONGODB_URI가 설정되지 않았습니다." }, { status: 503 });
  }

  const collection = getCollection(await clientPromise);
  await collection.updateOne(
    { _id: linkId },
    { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
    { upsert: true },
  );

  return Response.json({ ok: true });
}

// 링크별 클릭 수 조회
export async function GET() {
  const clientPromise = getMongoClient();
  if (!clientPromise) {
    return Response.json({ error: "MONGODB_URI가 설정되지 않았습니다." }, { status: 503 });
  }

  const docs = await getCollection(await clientPromise).find().toArray();
  const counts = Object.fromEntries(docs.map((d) => [d._id, d.count]));
  return Response.json({ counts });
}
