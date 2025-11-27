import { NextResponse } from "next/server";
import { writeFile, readFile, mkdir } from "fs/promises";
import path from "path";
import fs from "fs";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    if (!file.name.toLowerCase().endsWith(".json")) {
      return NextResponse.json(
        { error: "Only JSON files allowed" },
        { status: 400 }
      );
    }

    const cleanName = file.name
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9\-\.]/g, "");

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // 1. Define Directory & Ensure it exists (Prevents ENOENT errors)
    const dataDir = path.join(process.cwd(), "src/app/blogs/[slug]/data");
    if (!fs.existsSync(dataDir)) {
      await mkdir(dataDir, { recursive: true });
    }

    // 2. Save the file
    const filePath = path.join(dataDir, cleanName);
    await writeFile(filePath, buffer);

    // 3. Parse JSON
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

    // 4. Update blogPosts.json
    const blogPostsPath = path.join(dataDir, "blogPosts.json");
    let blogPosts = [];
    try {
      const existingData = await readFile(blogPostsPath, "utf-8");
      blogPosts = JSON.parse(existingData);
    } catch (error) {
      console.warn("blogPosts.json not found, creating new.");
      blogPosts = [];
    }

    // --- UNIVERSAL DATA EXTRACTION LOGIC ---
    const fileSlug = cleanName.replace(".json", "");
    let extractedTitle = "Untitled Post";
    let extractedContent = "No description available.";
    let extractedCategory = "General";
    let extractedKeywords = [];

    // HELPER: Function to find text in an array of blocks
    const findTextInBlocks = (blocks: any[]) => {
      const para = blocks.find((b: any) => b.type === "paragraph");
      if (para && para.text) {
        const words = para.text.split(/\s+/);
        return words.slice(0, 30).join(" ") + "...";
      }
      return "";
    };

    // SCENARIO A: The root is an Array (Old Format)
    if (Array.isArray(jsonContent)) {
      const h1 = jsonContent.find((b: any) => b.type === "heading" && b.level === 1);
      if (h1?.text) extractedTitle = h1.text;
      
      const desc = findTextInBlocks(jsonContent);
      if (desc) extractedContent = desc;
    } 
    // SCENARIO B: The root is Object with "meta" (New Format)
    else if (jsonContent.meta) {
      extractedTitle = jsonContent.meta.title || extractedTitle;
      extractedCategory = jsonContent.meta.category || "General";
      extractedKeywords = jsonContent.meta.keywords || []; // Correctly mapping keywords
      
      // Try to get description from meta, otherwise look in content array
      if (jsonContent.meta.description) {
        extractedContent = jsonContent.meta.description;
      } else if (Array.isArray(jsonContent.content)) {
        const desc = findTextInBlocks(jsonContent.content);
        if (desc) extractedContent = desc;
      }
    } 
    // SCENARIO C: Flat Object (Legacy/Other)
    else {
      extractedTitle = jsonContent.title || extractedTitle;
      extractedCategory = jsonContent.category || extractedCategory;
      
      if (jsonContent.description) {
        extractedContent = jsonContent.description;
      } else if (typeof jsonContent.content === "string") {
        extractedContent = jsonContent.content.substring(0, 150) + "...";
      }
    }

    const newEntry = {
      id: (blogPosts.length + 1).toString(),
      slug: fileSlug,
      title: extractedTitle,
      image: `/images/${fileSlug}.jpg`, 
      category: extractedCategory,
      content: extractedContent,
      keywords: extractedKeywords,
      published: true,
      date: new Date().toISOString().split("T")[0],
      contentFile: cleanName,
      Canonical: `https://www.cagsgrp.com/blogs/${fileSlug}`,
    };

    // Remove duplicates (optional: remove old entry if slug exists to update it)
    const filteredPosts = blogPosts.filter((p: any) => p.slug !== fileSlug);
    filteredPosts.push(newEntry);

    await writeFile(blogPostsPath, JSON.stringify(filteredPosts, null, 2));

    return NextResponse.json({
      success: true,
      fileName: cleanName,
      msg: "File processed successfully",
    });

  } catch (err: any) {
    console.error("Upload Error:", err);
    return NextResponse.json(
      { error: "Server error", details: err.message },
      { status: 500 }
    );
  }
}