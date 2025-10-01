"use client";
import React, { useEffect, useRef, useState } from "react";
import Hls from "hls.js";

export default function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameraTime, setCameraTime] = useState<string>("");

  useEffect(() => {
    if (!videoRef.current) return;

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource("/stream/stream.m3u8");
      hls.attachMedia(videoRef.current);

      // ✅ Listen for metadata (EXT-X-PROGRAM-DATE-TIME)
      hls.on(Hls.Events.FRAG_PARSING_METADATA, (_event, data) => {
        data.samples.forEach((sample) => {
          const text = new TextDecoder("utf-8").decode(sample.data);
          console.log("ID3 Metadata:", text);
        });
      });

      // ✅ Listen for fragment loading (segment info)
      hls.on(Hls.Events.FRAG_LOADED, (_event, data) => {
        if (data && data.frag && data.frag.programDateTime) {
          const ts = new Date(data.frag.programDateTime).toLocaleString();
          setCameraTime(ts);
          console.log("Camera datetime:", ts);
        }
      });
    } else if (videoRef.current.canPlayType("application/vnd.apple.mpegurl")) {
      videoRef.current.src = "/stream/stream.m3u8";
    }

    // Fallback: update system time if no metadata
    const interval = setInterval(() => {
      if (!cameraTime) {
        setCameraTime(new Date().toLocaleString());
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [cameraTime]);

  return (
    <div className="relative w-full h-full">
      <video
        ref={videoRef}
        controls
        autoPlay
        muted
        playsInline
        className="object-cover w-full h-full object-right"
      />
      
    </div>
  );
}
