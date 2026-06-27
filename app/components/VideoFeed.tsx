"use client";

import { useState, useEffect, useRef } from "react";
import { Video } from "@imagekit/next";
import { IVideo } from "../test/models/Video";
import VideoComponent from "./VideoComponent";
import {
  ChevronUp,
  ChevronDown,
  Heart,
  X,
  MessageCircle,
  Share2,
  User,
  Volume2,
  VolumeX,
} from "lucide-react";

interface VideoFeedProps {
  videos: IVideo[];
}

export default function VideoFeed({ videos }: VideoFeedProps) {
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [likedVideos, setLikedVideos] = useState<Record<string, boolean>>({});

  // Handle keyboard navigation for active video in modal
  useEffect(() => {
    if (activeVideoIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "j") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowUp" || e.key === "k") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeVideoIndex, videos]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (activeVideoIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeVideoIndex]);

  const handleNext = () => {
    if (activeVideoIndex === null) return;
    if (activeVideoIndex < videos.length - 1) {
      setActiveVideoIndex(activeVideoIndex + 1);
    }
  };

  const handlePrev = () => {
    if (activeVideoIndex === null) return;
    if (activeVideoIndex > 0) {
      setActiveVideoIndex(activeVideoIndex - 1);
    }
  };

  const closeModal = () => {
    setActiveVideoIndex(null);
  };

  const toggleLike = (videoId: string) => {
    setLikedVideos((prev) => ({
      ...prev,
      [videoId]: !prev[videoId],
    }));
  };

  const handleShare = (video: IVideo) => {
    const shareUrl = window.location.origin;
    if (navigator.share) {
      navigator
        .share({
          title: video.title,
          text: video.description,
          url: shareUrl,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(shareUrl);
      alert("Platform URL copied to clipboard! 📋");
    }
  };

  const activeVideo = activeVideoIndex !== null ? videos[activeVideoIndex] : null;

  return (
    <div>
      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {videos.map((video, index) => (
          <VideoComponent
            key={video._id?.toString()}
            video={video}
            onClick={() => setActiveVideoIndex(index)}
          />
        ))}

        {videos.length === 0 && (
          <div className="col-span-full text-center py-20 bg-base-100/20 rounded-3xl border border-base-content/10">
            <p className="text-base-content/60 font-semibold">
              No reels found. Be the first to upload!
            </p>
          </div>
        )}
      </div>

      {/* Immersive Vertical Reels Modal */}
      {activeVideoIndex !== null && activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md">
          {/* Close Button */}
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 z-50 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer border border-white/10"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Main Reels Viewer Container */}
          <div className="flex h-full w-full max-w-[500px] md:max-w-[550px] relative items-center justify-center p-0 md:p-4">
            {/* Navigation Arrows for desktop (Left/Right equivalent to Prev/Next) */}
            {activeVideoIndex > 0 && (
              <button
                onClick={handlePrev}
                className="absolute left-[-60px] top-1/2 -translate-y-1/2 z-50 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer hidden lg:flex border border-white/10"
              >
                <ChevronUp className="w-6 h-6 -rotate-90" />
              </button>
            )}
            {activeVideoIndex < videos.length - 1 && (
              <button
                onClick={handleNext}
                className="absolute right-[-60px] top-1/2 -translate-y-1/2 z-50 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer hidden lg:flex border border-white/10"
              >
                <ChevronDown className="w-6 h-6 -rotate-90" />
              </button>
            )}

            {/* Reel Card Container */}
            <div className="relative w-full h-full md:h-[88vh] md:rounded-3xl overflow-hidden bg-black flex items-center justify-center shadow-2xl border border-white/10">
              {/* ImageKit Video Player */}
              <div className="w-full h-full relative">
                <Video
                  src={activeVideo.videoUrl}
                  className="w-full h-full object-contain"
                  controls={false}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                />

                {/* Click to Toggle Mute Overlay */}
                <div
                  onClick={() => setIsMuted(!isMuted)}
                  className="absolute inset-0 cursor-pointer"
                ></div>

                {/* Mute Button HUD */}
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="absolute top-4 left-4 z-40 p-2.5 bg-black/50 hover:bg-black/75 text-white rounded-full border border-white/10 transition-colors"
                >
                  {isMuted ? (
                    <VolumeX className="w-4.5 h-4.5" />
                  ) : (
                    <Volume2 className="w-4.5 h-4.5" />
                  )}
                </button>

                {/* Video Info HUD Overlay (Bottom) */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 pt-16 text-white flex flex-col gap-2 z-30 pointer-events-none">
                  {activeVideo.uploader && (
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-8 h-8 rounded-full bg-primary/30 flex items-center justify-center border border-white/20">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-extrabold text-sm">
                        @{activeVideo.uploader}
                      </span>
                    </div>
                  )}
                  <h2 className="font-bold text-lg leading-tight">
                    {activeVideo.title}
                  </h2>
                  <p className="text-sm opacity-80 line-clamp-3 leading-snug">
                    {activeVideo.description}
                  </p>
                </div>
              </div>

              {/* Action Buttons HUD Overlay (Right Column) */}
              <div className="absolute right-4 bottom-24 flex flex-col gap-5 items-center z-40">
                {/* Like Button */}
                <div className="flex flex-col items-center">
                  <button
                    onClick={() => toggleLike(activeVideo._id!.toString())}
                    className="p-3.5 bg-black/50 hover:bg-black/70 rounded-full border border-white/10 text-white transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <Heart
                      className={`w-6 h-6 transition-colors ${
                        likedVideos[activeVideo._id!.toString()]
                          ? "fill-red-500 text-red-500"
                          : "text-white"
                      }`}
                    />
                  </button>
                  <span className="text-xs text-white mt-1 font-bold">
                    {likedVideos[activeVideo._id!.toString()] ? 1 : 0}
                  </span>
                </div>

                {/* Comment Button */}
                <div className="flex flex-col items-center">
                  <button
                    onClick={() => alert("Comments feature coming soon! 💬")}
                    className="p-3.5 bg-black/50 hover:bg-black/70 rounded-full border border-white/10 text-white transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <MessageCircle className="w-6 h-6" />
                  </button>
                  <span className="text-xs text-white mt-1 font-bold">0</span>
                </div>

                {/* Share Button */}
                <div className="flex flex-col items-center">
                  <button
                    onClick={() => handleShare(activeVideo)}
                    className="p-3.5 bg-black/50 hover:bg-black/70 rounded-full border border-white/10 text-white transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <Share2 className="w-6 h-6" />
                  </button>
                  <span className="text-xs text-white mt-1 font-bold text-center">
                    Share
                  </span>
                </div>
              </div>

              {/* Mobile swipe/click helper buttons (Up/Down) */}
              <div className="absolute left-4 bottom-24 flex flex-col gap-3 z-40 lg:hidden">
                {activeVideoIndex > 0 && (
                  <button
                    onClick={handlePrev}
                    className="p-3 bg-black/50 hover:bg-black/70 rounded-full border border-white/10 text-white"
                  >
                    <ChevronUp className="w-5 h-5" />
                  </button>
                )}
                {activeVideoIndex < videos.length - 1 && (
                  <button
                    onClick={handleNext}
                    className="p-3 bg-black/50 hover:bg-black/70 rounded-full border border-white/10 text-white"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}