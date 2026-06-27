"use client";

import { useRef, useState } from "react";
import { Video } from "@imagekit/next";
import { IVideo } from "../test/models/Video";
import { Play, User } from "lucide-react";

interface VideoComponentProps {
  video: IVideo;
  onClick: () => void;
}

export default function VideoComponent({ video, onClick }: VideoComponentProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    const videoEl = containerRef.current?.querySelector("video");
    if (videoEl) {
      videoEl.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    const videoEl = containerRef.current?.querySelector("video");
    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
    }
  };

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group flex flex-col bg-base-100/40 backdrop-blur-md border border-base-content/10 rounded-2xl overflow-hidden hover:scale-[1.02] hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 cursor-pointer"
    >
      {/* Video Container */}
      <div className="relative aspect-[9/16] bg-black/40 overflow-hidden">
        <Video
          src={video.videoUrl}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loop
          muted
          playsInline
        />

        {/* Hover Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300"></div>

        {/* Play Icon Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="p-4 bg-primary/90 text-primary-content rounded-full shadow-lg shadow-primary/30 scale-75 group-hover:scale-100 transition-all duration-300">
            <Play className="w-6 h-6 fill-current" />
          </div>
        </div>

        {/* Bottom Metadata overlay when not hovered (similar to real feeds) */}
        <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-1 text-white z-10 transition-transform duration-300 group-hover:translate-y-[-4px]">
          {video.uploader && (
            <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md border border-white/10 px-2 py-0.5 rounded-full text-xs font-semibold w-fit">
              <User className="w-3 h-3" />
              <span>@{video.uploader}</span>
            </div>
          )}
          <h3 className="font-bold text-sm line-clamp-1 mt-1">{video.title}</h3>
        </div>
      </div>

      {/* Card Details (Shows description) */}
      <div className="p-4 flex-1 flex flex-col justify-between bg-base-100/20">
        <p className="text-xs text-base-content/75 line-clamp-2 font-medium">
          {video.description}
        </p>
      </div>
    </div>
  );
}