import { useRef, useState } from "react";
import { uploadAudio } from "../services/audio.service";

export function useRecorder() {
    const [isRecording, setIsRecording] = useState(false);
    const [audioUrl, setAudioUrl] = useState("");
    const [isUploading, setIsUploading] = useState(false);
    const [transcript, setTranscript] = useState("");
    const [translation, setTranslation] = useState("");
    const mediaRecorder = useRef<MediaRecorder | null>(null);
    const audioChunks = useRef<Blob[]>([]);
    const [sourceLanguage, setSourceLanguage] = useState("en");
    const [targetLanguage, setTargetLanguage] = useState("ja");

    const startRecording = async () => {
        const stream = await navigator.mediaDevices.getUserMedia({
            audio: true,
        });

        mediaRecorder.current = new MediaRecorder(stream);

        audioChunks.current = [];

        mediaRecorder.current.ondataavailable = (event) => {
            audioChunks.current.push(event.data);
        };

        mediaRecorder.current.onstop = async () => {
            const blob = new Blob(audioChunks.current, {
                type: "audio/webm",
            });

            const response = await uploadAudio(
                blob,
                sourceLanguage,
                targetLanguage
            );

            setAudioUrl(response);

            try {
                setIsUploading(true);

                const response = await uploadAudio(
                    blob,
                    sourceLanguage,
                    targetLanguage
                );

                setTranscript(response.transcript);
                setTranslation(response.translation);
            } catch (error) {
                console.error(error);
            } finally {
                setIsUploading(false);
            }
        };

        mediaRecorder.current.start();
        setIsRecording(true);
    };

    const stopRecording = () => {
        mediaRecorder.current?.stop();
        setIsRecording(false);
    };

    return {
        isRecording,
        audioUrl,
        transcript,
        translation,
        isUploading,
        sourceLanguage,
        targetLanguage,
        setSourceLanguage,
        setTargetLanguage,
        startRecording,
        stopRecording,
    };
}