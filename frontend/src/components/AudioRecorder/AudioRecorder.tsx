import { useRecorder } from "../../hooks/useRecorder";

export default function AudioRecorder() {
    const {
        isRecording,
        audioUrl,
        startRecording,
        stopRecording,
        isUploading,
        uploadResult,
    } = useRecorder();

    return (
        <div>
            <h2>🎤 Audio Recorder</h2>

            {!isRecording ? (
                <button onClick={startRecording}>
                    Start Recording
                </button>
            ) : (
                <button onClick={stopRecording}>
                    Stop Recording
                </button>
            )}

            {isUploading && <p>Uploading...</p>}

            {uploadResult && (
                <p>
                    ✅ Uploaded: {uploadResult}
                </p>
            )}

            {audioUrl && (
                <div style={{ marginTop: "20px" }}>
                    <audio controls src={audioUrl} />
                </div>
            )}
        </div>
    );
}