import React, { useState, useEffect, useRef } from 'react';

export default function HomePage(props) {
  const { setFile, setAudioStream } = props;

  const [recordingStatus, setRecordingStatus] = useState('inactive');
  const [duration, setDuration] = useState(0);

  const mediaRecorder = useRef(null);
  const chunksRef = useRef([]); // store chunks per session

  const mimeType = 'audio/webm';

  async function startRecording() {
    let tempStream;
    console.log("Start Recording");

    try {
      const streamData = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: false,
      });
      tempStream = streamData;
    } catch (err) {
      console.log(err.message);
      return;
    }

    setRecordingStatus("recording");
    chunksRef.current = []; // reset chunks for new session

    const media = new MediaRecorder(tempStream, { mimeType });
    mediaRecorder.current = media;

    mediaRecorder.current.ondataavailable = (event) => {
      if (event.data && event.data.size > 0) {
        chunksRef.current.push(event.data); // store in ref
      }
    };

    mediaRecorder.current.onstop = () => {
      if (chunksRef.current.length === 0) {
        console.error("No audio chunks captured!");
        return;
      }
      const audioBlob = new Blob(chunksRef.current, { type: mimeType });
      setAudioStream(audioBlob);
      chunksRef.current = []; // clear ref
      setDuration(0);
    };

    mediaRecorder.current.start();
  }

  async function stopRecording() {
    setRecordingStatus("inactive");
    console.log("Stop recording");
    if (mediaRecorder.current) {
      mediaRecorder.current.stop();
    }
  }

  useEffect(() => {
    if (recordingStatus === 'inactive') {
      return;
    }
    const interval = setInterval(() => {
      setDuration(curr => curr + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [recordingStatus]);

  return (
    <main className="flex-1 p-6 flex gap-5 flex-col justify-center text-center pb-20 bg-gradient-to-b from-[#C5B0CD]/30 to-white">
      {/* Title */}
      <h1 className="font-bold text-5xl sm:text-6xl md:text-7xl text-[#934790]">
        Mini<span className="text-[#CC66DA]">Transcriber</span>
      </h1>

      {/* Subtitle */}
      <h3 className="font-medium md:text-lg text-gray-700">
        Record<span className="text-[#CC66DA]">&rarr;</span> Transcribe
        <span className="text-[#CC66DA]">&rarr;</span> Translate
      </h3>

      {/* Record Button */}
      <button
        onClick={recordingStatus === 'recording' ? stopRecording : startRecording}
        className="flex px-6 py-3 rounded-xl items-center text-base justify-between gap-4 mx-auto w-72 max-w-full my-6
                   bg-[#934790] hover:bg-[#CC66DA] transition-colors shadow-md"
      >
        <p className="text-white font-medium">
          {recordingStatus === "inactive" ? "Start Recording" : "Stop Recording"}
        </p>
        <div className="flex items-center gap-2">
          {duration > 0 && <p className="text-sm text-white">{duration}s</p>}
          <i
            className={
              "fa-solid fa-microphone text-lg transition-colors " +
              (recordingStatus === "recording" ? "text-[#C5B0CD]" : "text-white")
            }
          ></i>
        </div>
      </button>

      {/* Upload Option */}
      <p className="text-base text-gray-600">
        Or{" "}
        <label className="text-[#934790] cursor-pointer hover:text-[#CC66DA] font-medium duration-200">
          upload{" "}
          <input
            onChange={(e) => {
              const tempFile = e.target.files[0];
              setFile(tempFile);
            }}
            className="hidden"
            type="file"
            accept=".mp3, .wav"
          />{" "}
          mp3 file
        </label>
      </p>

      {/* Footer */}
      <p className="italic text-gray-500 mt-2">
        Transcribe and Translate for FREE
      </p>
    </main>
  );
}
