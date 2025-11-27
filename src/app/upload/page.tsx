"use client";
import { useEffect, useState } from "react";

export default function UploadPage() {
  const [allowed, setAllowed] = useState(false);
  const [error, setError] = useState("");
  const uploadFile = async (e: any) => {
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
        alert(out.error);
      }
    } catch (err) {
      alert("An error occurred during upload.");
      console.error(err);
    }
  };

  if (error) return <div className="p-6 text-red-600">{error}</div>;
 
  return (
    <div className="p-10">
      <h1 className="text-xl font-bold mb-4">Upload JSON</h1>
      <input
        type="file"
        accept="application/json"
        onChange={uploadFile}
        className="border p-2"
      />
    </div>
  );
}