import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const articlePath = path.join(process.cwd(), "app", "articles", "content", `${slug}.md`);
    
    const content = await fs.readFile(articlePath, "utf8");
    
    return new NextResponse(content, {
      headers: {
        "Content-Type": "text/plain",
      },
    });
  } catch (error) {
    return new NextResponse("Article not found", { status: 404 });
  }
}