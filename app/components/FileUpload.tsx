"use client";

import { useRef } from "react";
import { upload } from "@imagekit/next";

interface FileUploadProps {
  fileType: "image" | "video";
  onSuccess: (res: any) => void;
  onProgress?: (progress: number) => void;
}

export default function FileUpload({
  fileType,
  onSuccess,
  onProgress,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (file: File) => {
    const auth = await fetch("/api/upload-auth").then((res) => res.json());

    const result = await upload({
      file,
      fileName: `${Date.now()}-${file.name}`,
      token: auth.token,
      signature: auth.signature,
      expire: auth.expire,
      publicKey: auth.publicKey,
      folder: fileType === "video" ? "/videos" : "/images",
      useUniqueFileName: true,

      onProgress: (evt) => {
        if (onProgress && evt.total) {
          const percent = Math.round((evt.loaded / evt.total) * 100);
          onProgress(percent);
        }
      },
    });

    onSuccess(result);
  };

  return (
    <input
      ref={inputRef}
      type="file"
      accept={fileType === "video" ? "video/*" : "image/*"}
      className="file-input file-input-bordered w-full"
      onChange={(e) => {
        const file = e.target.files?.[0];
        if (file) handleFileChange(file);
      }}
    />
  );
}