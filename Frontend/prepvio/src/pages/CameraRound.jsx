import { useEffect, useState } from "react";
import Camera from "../components/Camera";
import Avatar from "../components/Avatar";

export default function CameraRound() {
  const [cameraAllowed, setCameraAllowed] = useState(false);
  const [aiSpeaking, setAiSpeaking] = useState(false);

  // Check camera permission
  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ video: true, audio: true })
      .then(stream => {
        setCameraAllowed(true);
        // stop immediately (Camera component will reopen)
        stream.getTracks().forEach(t => t.stop());
      })
      .catch(() => {
        setCameraAllowed(false);
      });
  }, []);

  // Simulate AI speaking
  useEffect(() => {
    setAiSpeaking(true);
    const timer = setTimeout(() => setAiSpeaking(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <h2>Camera Interview</h2>

      {/* STEP 9 LOGIC */}
      {cameraAllowed ? (
        <Camera />
      ) : (
        <Avatar speaking={aiSpeaking} />
      )}

      <p>
        {cameraAllowed
          ? "Camera is ON"
          : "Camera access denied — switching to avatar"}
      </p>
    </div>
  );
}
