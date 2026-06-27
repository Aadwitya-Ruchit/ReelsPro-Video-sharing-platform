"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useNotification } from "./Notification";
import { apiClient } from "@/lib/api-client";
import FileUpload from "./FileUpload";

// Define the type for the upload response we expect
type UploadResponse = {
  filePath: string;
  url: string;
  thumbnailUrl?: string;
};

interface VideoFormData {
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
}

export default function VideoUploadForm() {
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { showNotification } = useNotification();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<VideoFormData>({
    defaultValues: {
      title: "",
      description: "",
      videoUrl: "",
      thumbnailUrl: "",
    },
  });

  const handleUploadSuccess = (response: UploadResponse) => {
    setValue("videoUrl", response.filePath);
    setValue("thumbnailUrl", response.thumbnailUrl || response.filePath);
    showNotification("Video uploaded successfully!", "success");
  };

  const handleUploadProgress = (progress: number) => {
    setUploadProgress(progress);
  };

  const onSubmit = async (data: VideoFormData) => {
    if (!data.videoUrl) {
      showNotification("Please upload a video first", "error");
      return;
    }

    setLoading(true);

    try {
      await apiClient.createVideo(data);
      showNotification("Video published successfully! 🎬", "success");
      
      // Redirect to the home page feed
      router.push("/");
    } catch (error) {
      showNotification(
        error instanceof Error ? error.message : "Failed to publish video",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Title */}
      <div className="form-control">
        <label className="label py-1">
          <span className="label-text font-semibold text-base-content/75">Reel Title</span>
        </label>
        <input
          type="text"
          placeholder="Give your reel a catchy title..."
          className={`input input-bordered w-full focus:input-primary transition-all duration-200 rounded-xl ${
            errors.title ? "input-error border-error" : ""
          }`}
          {...register("title", { required: "Title is required" })}
        />
        {errors.title && (
          <span className="text-error text-xs mt-1 font-medium">
            {errors.title.message}
          </span>
        )}
      </div>

      {/* Description */}
      <div className="form-control">
        <label className="label py-1">
          <span className="label-text font-semibold text-base-content/75">Description</span>
        </label>
        <textarea
          placeholder="Describe your video, add tags..."
          className={`textarea textarea-bordered w-full h-28 focus:textarea-primary transition-all duration-200 rounded-xl ${
            errors.description ? "textarea-error border-error" : ""
          }`}
          {...register("description", {
            required: "Description is required",
          })}
        />
        {errors.description && (
          <span className="text-error text-xs mt-1 font-medium">
            {errors.description.message}
          </span>
        )}
      </div>

      {/* Video Upload Component */}
      <div className="form-control">
        <label className="label py-1">
          <span className="label-text font-semibold text-base-content/75">Select Video File</span>
        </label>
        <div className="border-2 border-dashed border-base-content/20 rounded-2xl p-4 bg-base-200/30 hover:border-primary/50 transition-colors">
          <FileUpload
            fileType="video"
            onSuccess={handleUploadSuccess}
            onProgress={handleUploadProgress}
          />
        </div>

        {uploadProgress > 0 && (
          <div className="mt-4 space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-base-content/60">Uploading file...</span>
              <span className="text-primary">{uploadProgress}%</span>
            </div>
            <div className="w-full bg-base-200 rounded-full h-2 overflow-hidden border border-base-content/5">
              <div
                className="bg-gradient-to-r from-primary to-secondary h-full rounded-full transition-all duration-200"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="btn btn-primary w-full gap-2 rounded-xl mt-4 shadow-lg shadow-primary/25 hover:shadow-primary/35 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200"
        disabled={loading || !uploadProgress}
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Publishing Reel...
          </>
        ) : (
          "Publish Reel"
        )}
      </button>
    </form>
  );
}