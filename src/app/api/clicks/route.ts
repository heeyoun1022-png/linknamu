import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getClicksCollection, isDbConfigured } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

const linkIds = links.map((link) => link.id);

/** 링크별 클릭 수. DB가 연결되지 않았으면 counts는 null입니다. */
export async function GET() {
  if (!isDbConfigured()) return NextResponse.json({ counts: null });

  try {
    const clicks = await getClicksCollection();
    const docs = await clicks.find({ _id: { $in: linkIds } }).toArray();
    const counts = Object.fromEntries(linkIds.map((id) => [id, 0]));
    for (const doc of docs) counts[doc._id] = doc.count;
    return NextResponse.json({ counts });
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return NextResponse.json({ counts: null }, { status: 503 });
  }
}

/** 클릭 1회 기록. body: { "id": "링크 id" } */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const id: unknown = body?.id;
  if (typeof id !== "string" || !linkIds.includes(id)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  if (!isDbConfigured()) return NextResponse.json({ saved: false });

  try {
    const clicks = await getClicksCollection();
    await clicks.updateOne({ _id: id }, { $inc: { count: 1 } }, { upsert: true });
    return NextResponse.json({ saved: true });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json({ saved: false }, { status: 503 });
  }
}
