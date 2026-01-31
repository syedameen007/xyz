import { useEffect, useRef } from "react";

export default function Camera() {
  const videoRef = useRef(null);
  let stream;

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      .then(s => {
        stream = s;
        videoRef.current.srcObject = stream;
      });

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return <video ref={videoRef} autoPlay playsInline />;
}
