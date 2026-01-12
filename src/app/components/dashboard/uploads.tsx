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

  if (error) return <div className="p-2 text-red-600">{error}</div>;
 
  return (
    <div className="p-2 gap-4 flex flex-inline">
      <h4 className="text-xl font-bold pt-3 text-black color-black">Upload JSON</h4>
      <input
        type="file"
        accept="application/json"
        onChange={uploadFile}
        className="border p-3 w-[85%] rounded text-black color-black border-black-300"
      />
    </div>
  );
}