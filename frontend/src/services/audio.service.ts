const API_URL = "http://127.0.0.1:8000";

export async function uploadAudio(
    blob: Blob,
    sourceLanguage: string,
    targetLanguage: string
) {
    const formData = new FormData();

    formData.append("file", blob, "recording.webm");
    formData.append("source_language", sourceLanguage);
    formData.append("target_language", targetLanguage);

    const response = await fetch(`${API_URL}/audio/upload`, {
        method: "POST",
        body: formData,
    });

    if (!response.ok) {
        throw new Error("Upload failed");
    }

    return await response.json();
}