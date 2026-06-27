"use client";

import React, { useEffect, useState } from "react";
import VideoFeed from "./components/VideoFeed";
import { IVideo } from "./test/models/Video";
import { apiClient } from "@/lib/api-client";
import { Loader2, Compass } from "lucide-react";

export default function Home() {
  const [videos, setVideos] = useState<IVideo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const data = await apiClient.getVideos();
        setVideos(data);
      } catch (error) {
        console.error("Error fetching videos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  return (
    <main className="flex-1 bg-base-300 py-10 px-4 relative overflow-hidden min-h-[calc(100vh-4rem)]">
      {/* Background Neon glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/5 blur-[120px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-secondary/5 blur-[150px] -z-10 pointer-events-none"></div>

      <div className="container mx-auto max-w-7xl">
        {/* Feed Header */}
        <div className="flex items-center gap-3 mb-8 border-b border-base-content/10 pb-4">
          <div className="p-2.5 bg-base-100/50 backdrop-blur-md rounded-xl border border-base-content/10 text-primary">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">Explore Reels</h1>
            <p className="text-xs text-base-content/50">Watch the latest trending short videos</p>
          </div>
        </div>

        {/* Feed Content */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
            <p className="text-sm text-base-content/50 font-medium animate-pulse">Loading feed...</p>
          </div>
        ) : (
          <VideoFeed videos={videos} />
        )}
      </div>
    </main>
  );
}