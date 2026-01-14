"use client";
import { useState, type ChangeEvent } from "react";

export default function UploadPage() {
  const [error, setError] = useState("");

  const uploadFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/json") {
      alert("Only JSON files allowed");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const out = await res.json();
      
      if (res.ok) {
        alert(out.msg);
      } else {
        setError(out.error);
      }
    } catch (err) {
      alert("An error occurred during upload.");
      console.error(err);
    }
  };

  const handleDownloadTemplate = () => {
    const template = {
      id: "unique-id-here",
      slug: "blog-post-slug",
      title: "Blog Post Title",
      image: "/path/to/image.jpg",
      category: "Category Name",
      content: [
        { type: "paragraph", text: "This is the first paragraph of your blog post." },
        { type: "heading", level: 2, text: "Section Title" },
        { type: "paragraph", text: "This is another paragraph under a section." },
        { type: "list", items: ["List item 1", "List item 2"] }
      ],
      keywords: ["keyword1", "keyword2"],
      published: true,
      date: "YYYY-MM-DD",
      contentFile: "blog-post-slug.json",
      Canonical: "https://www.example.com/blogs/blog-post-slug",
      author: "Author Name"
    };

    const jsonString = JSON.stringify(template, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "blog-post-template.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (error) return <div className="p-2 text-red-600">{error}</div>;
 
  return (
    <div className="p-2 gap-4 flex flex-inline">
      <h4 className="text-xl font-bold pt-3 text-black color-black">Upload</h4>
      <input
        type="file"
        accept="application/json"
        onChange={uploadFile}
        className="border p-3 w-auto h-auto rounded text-black color-black border-black-300"
      />
      <p className="text-black text-center color-black p-2 mt-2">JSON File</p>
      <button className="border px-4 rounded bg-black text-white border-black-200" onClick={handleDownloadTemplate}>Download Template</button>
    </div>
  );
}