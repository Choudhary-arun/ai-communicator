import { api } from "../api/client";

export async function uploadAudio(blob: Blob) {
    const formData = new FormData();

    formData.append("file", blob, "recording.webm");

    const response = await api.post("/audio/upload", formData);

    return response.data;
}