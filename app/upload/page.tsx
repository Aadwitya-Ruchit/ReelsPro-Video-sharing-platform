"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import VideoUploadForm from "../components/VideoUploadForm";

export default function VideoUploadPage() {
  return (
    <div className="flex-1 bg-base-300 py-12 px-4 relative overflow-hidden min-h-[calc(100vh-4rem)]">
      {/* Background Neon Glow */}
      <div className="absolute top-1/3 right-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-primary/10 blur-[100px] -z-10 pointer-events-none"></div>

      <div className="max-w-2xl mx-auto">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-base-content/60 hover:text-primary hover:translate-x-[-2px] transition-all duration-200 mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:scale-105" />
          Back to Feed
        </Link>

        {/* Form Container */}
        <div className="bg-base-100/40 backdrop-blur-xl border border-base-content/10 p-8 rounded-3xl shadow-2xl">
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
              Upload New Reel
            </h1>
            <p className="text-sm text-base-content/60">
              Publish your short video to the feed. Ensure it matches a vertical 9:16 aspect ratio for the best viewing experience.
            </p>
          </div>

          <VideoUploadForm />
        </div>
      </div>
    </div>
  );
}