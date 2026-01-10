import { NextResponse } from "next/server";
import prisma from "@/lib/prisma"; // Ensure you have your Prisma client instance imported here

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    // 1. Validation
    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    if (!file.name.toLowerCase().endsWith(".json")) {
      return NextResponse.json(
        { error: "Only JSON files allowed" },
        { status: 400 }
      );
    }

    // 2. Read and Parse the File
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const fileContentStr = buffer.toString("utf-8");

    let jsonContent;
    try {
      jsonContent = JSON.parse(fileContentStr);
    } catch (e) {
      return NextResponse.json(
        { error: "Invalid JSON content" },
        { status: 400 }
      );
    }

    // 3. Generate Slug
    const cleanName = file.name
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9\-\.]/g, "");
    
    const fileSlug = cleanName.replace(".json", "");

    // 4. Universal Data Extraction (Same logic as your previous route)
    let extractedTitle = "Untitled Post";
    let extractedDescription = "No description available.";
    let extractedCategory = "General";
    let extractedKeywords: string[] = [];

    // Helper: Find text in blocks
    const findTextInBlocks = (blocks: any[]) => {
      const para = blocks.find((b: any) => b.type === "paragraph");
      if (para && para.text) {
        const words = para.text.split(/\s+/);
        return words.slice(0, 30).join(" ") + "...";
      }
      return "";
    };

    // SCENARIO A: Array Root
    if (Array.isArray(jsonContent)) {
      const h1 = jsonContent.find((b: any) => b.type === "heading" && b.level === 1);
      if (h1?.text) extractedTitle = h1.text;
      const desc = findTextInBlocks(jsonContent);
      if (desc) extractedDescription = desc;
    } 
    // SCENARIO B: Object with Meta
    else if (jsonContent.meta) {
      extractedTitle = jsonContent.meta.title || extractedTitle;
      extractedCategory = jsonContent.meta.category || "General";
      extractedKeywords = jsonContent.meta.keywords || [];

      if (jsonContent.meta.description) {
        extractedDescription = jsonContent.meta.description;
      } else if (Array.isArray(jsonContent.content)) {
        const desc = findTextInBlocks(jsonContent.content);
        if (desc) extractedDescription = desc;
      }
    } 
    // SCENARIO C: Flat Object
    else {
      extractedTitle = jsonContent.title || extractedTitle;
      extractedCategory = jsonContent.category || extractedCategory;
      if (jsonContent.description) {
        extractedDescription = jsonContent.description;
      } else if (typeof jsonContent.content === "string") {
        extractedDescription = jsonContent.content.substring(0, 150) + "...";
      }
    }

    // 5. Database Operation (Upsert)
    // We use upsert to create if it doesn't exist, or update if the slug matches.
    const savedPost = await prisma.blogPost.upsert({
      where: { slug: fileSlug },
      update: {
        title: extractedTitle,
        contentJson: jsonContent, // Saving the RAW JSON structure here
        description: extractedDescription,
        category: extractedCategory,
        image: `/images/${fileSlug}.jpg`,
        keywords: extractedKeywords,
        canonical: `https://www.cagsgrp.com/blogs/${fileSlug}`,
        published: true,
        updatedAt: new Date(),
      },
      create: {
        slug: fileSlug,
        title: extractedTitle,
        contentJson: jsonContent, // Saving the RAW JSON structure here
        description: extractedDescription,
        category: extractedCategory,
        image: `/images/${fileSlug}.jpg`,
        keywords: extractedKeywords,
        canonical: `https://www.cagsgrp.com/blogs/${fileSlug}`,
        published: true,
      },
    });

    return NextResponse.json({
      success: true,
      slug: savedPost.slug,
      id: savedPost.id,
      msg: "Blog post saved to database successfully",
    });

  } catch (err: any) {
    console.error("Database Upload Error:", err);
    return NextResponse.json(
      { error: "Server error", details: err.message },
      { status: 500 }
    );
  }
}