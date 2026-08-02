import { useRecorder } from "../../hooks/useRecorder";

export default function AudioRecorder() {
    const {
        isRecording,
        audioUrl,
        startRecording,
        stopRecording,
        transcript,
        translation,
        sourceLanguage,
        targetLanguage,
        setSourceLanguage,
        setTargetLanguage,
    } = useRecorder();

    return (
        <div>
            <h2>🎤 Audio Recorder</h2>
            <div style={{ marginBottom: "20px" }}>
                <div>
                    <label>Source Language: </label>
                    <select
                        value={sourceLanguage}
                        onChange={(e) => setSourceLanguage(e.target.value)}
                    >
                        <option value="en">English</option>
                        <option value="ja">Japanese</option>
                    </select>
                </div>

                <br />

                <div>
                    <label>Target Language: </label>
                    <select
                        value={targetLanguage}
                        onChange={(e) => setTargetLanguage(e.target.value)}
                    >
                        <option value="ja">Japanese</option>
                        <option value="en">English</option>
                    </select>
                </div>
            </div>

            {!isRecording ? (
                <button onClick={startRecording}>
                    Start Recording
                </button>
            ) : (
                <button onClick={stopRecording}>
                    Stop Recording
                </button>
            )}

            {transcript && (
                <div style={{ marginTop: "20px" }}>
                    <h3>Transcript</h3>
                    <p>{transcript}</p>
                </div>
            )}

            {translation && (
                <div style={{ marginTop: "20px" }}>
                    <h3>Translation</h3>
                    <p>{translation}</p>
                </div>
            )}

            {audioUrl && (
                <div style={{ marginTop: "20px" }}>
                    <audio controls src={audioUrl} />
                </div>
            )}
        </div>
    );
}