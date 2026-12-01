import { useCallback, useEffect, useRef, useState } from "react";

interface CameraCaptureProps {
  onCapture: (file: File) => void;
}

function CameraCapture({ onCapture }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const mountedRef = useRef(true);
  const requestIdRef = useRef(0);

  const [cameraActive, setCameraActive] = useState(false);
  const [isStarting, setIsStarting] = useState(true);
  const [error, setError] = useState("");

  const stopTracks = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }, []);

  const startCamera = useCallback(async () => {
    const requestId = ++requestIdRef.current;

    if (!navigator.mediaDevices?.getUserMedia) {
      setIsStarting(false);
      setError("Camera access is not supported in this browser.");
      return;
    }

    try {
      setError("");
      setIsStarting(true);
      stopTracks();

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      if (!mountedRef.current || requestId !== requestIdRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      streamRef.current = stream;
      setCameraActive(true);
    } catch (err) {
      if (!mountedRef.current || requestId !== requestIdRef.current) return;

      console.error("Camera error:", err);
      setCameraActive(false);
      setError(
        err instanceof Error ? err.message : "Unable to access camera.",
      );
    } finally {
      if (mountedRef.current && requestId === requestIdRef.current) {
        setIsStarting(false);
      }
    }
  }, [stopTracks]);

  useEffect(() => {
    mountedRef.current = true;
    startCamera();

    return () => {
      mountedRef.current = false;
      requestIdRef.current += 1;
      stopTracks();
    };
  }, [startCamera, stopTracks]);

  useEffect(() => {
    const video = videoRef.current;

    if (cameraActive && video && streamRef.current) {
      video.srcObject = streamRef.current;

      video.play().catch((err) => {
        console.error("Video playback error:", err);
        setError("Unable to display camera preview.");
      });
    }
  }, [cameraActive]);

  const stopCamera = () => {
    requestIdRef.current += 1;
    stopTracks();
    setCameraActive(false);
    setIsStarting(false);
  };

  const captureImage = () => {
    const video = videoRef.current;

    if (!video || !video.videoWidth || !video.videoHeight) {
      setError("Camera is not ready. Please try again.");
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");
    if (!context) return;

    context.translate(canvas.width, 0);
    context.scale(-1, 1);
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;

        const file = new File([blob], `camera-capture-${Date.now()}.jpg`, {
          type: "image/jpeg",
        });

        onCapture(file);
        stopCamera();
      },
      "image/jpeg",
      0.95,
    );
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <div className="mb-4 flex items-center gap-2">
        <span className="text-2xl">📷</span>
        <h3 className="text-lg font-bold text-gray-900">Camera Detection</h3>
      </div>

      {cameraActive ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full scale-x-[-1] rounded-xl bg-black"
        />
      ) : (
        <div className="flex min-h-48 items-center justify-center rounded-xl bg-gray-100 px-4">
          <p className="text-sm text-gray-500">
            {isStarting
              ? "Starting camera... Please allow camera access if prompted."
              : "Camera is off."}
          </p>
        </div>
      )}

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      {cameraActive ? (
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            onClick={captureImage}
            className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Capture Image
          </button>

          <button
            onClick={stopCamera}
            className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Close Camera
          </button>
        </div>
      ) : (
        !isStarting && (
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              onClick={startCamera}
              className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              {error ? "Retry Camera" : "Open Camera"}
            </button>
          </div>
        )
      )}
    </div>
  );
}

export default CameraCapture;
