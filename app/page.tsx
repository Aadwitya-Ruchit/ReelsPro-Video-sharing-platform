"use client";

import React, { useEffect, useState } from "react";
import VideoFeed from "./components/VideoFeed";
import { IVideo } from "./test/models/Video";
import { apiClient } from "@/lib/api-client"; 
import { useRouter } from "next/navigation";


export default function Home() {
  const router = useRouter();
  const [videos, setVideos] = useState<IVideo[]>([]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const data = await apiClient.getVideos();
        setVideos(data);
      } catch (error) {
        console.error("Error fetching videos:", error);
      }
    };

    fetchVideos();
  }, []);

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">ImageKit ReelsPro</h1>
      <VideoFeed videos={videos} />
       <div className="p-6">
      <button
        className="btn btn-primary"
        onClick={() => router.push("/upload")}
      >
        Upload Video
      </button>
    </div>
    </main>
  );
}