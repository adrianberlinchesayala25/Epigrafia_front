import { API_URL } from "./constants.js";

const HEALTH_TIMEOUT_MS = 8000;
const ANALYZE_TIMEOUT_MS = 60000;

async function fetchWithTimeout(url, options = {}, timeoutMs = 15000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, {
      ...options,
      signal: controller.signal,
    });
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new Error("La solicitud tardó demasiado. Inténtalo de nuevo.");
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

function parseServerError(payload) {
  if (!payload || typeof payload !== "object") {
    return null;
  }
  return payload.detail || payload.message || payload.error || null;
}

export async function checkBackendHealth() {
  const response = await fetchWithTimeout(`${API_URL}/api/health`, {}, HEALTH_TIMEOUT_MS);
  if (!response.ok) {
    throw new Error("Servidor no disponible");
  }
  return response.json();
}

export async function analyzeAudioBlob(audioBlob) {
  const formData = new FormData();
  formData.append("audio", audioBlob, "recording.wav");

  const response = await fetchWithTimeout(
    `${API_URL}/api/analyze`,
    {
      method: "POST",
      body: formData,
    },
    ANALYZE_TIMEOUT_MS,
  );

  const rawBody = await response.text();
  let payload = null;

  if (rawBody) {
    try {
      payload = JSON.parse(rawBody);
    } catch {
      payload = null;
    }
  }

  if (!response.ok) {
    const serverMessage = parseServerError(payload);
    throw new Error(serverMessage || `Error del servidor: ${response.status}`);
  }

  if (!payload) {
    throw new Error("Respuesta inválida del servidor");
  }

  return payload;
}
