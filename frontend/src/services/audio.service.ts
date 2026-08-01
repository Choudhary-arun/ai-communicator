import { api } from "../api/client";

export async function uploadAudio(blob: Blob) {
    const formData = new FormData();

    formData.append("file", blob, "recording.webm");

    const response = await api.post("/upload-audio", formData);

    return response.data;
}