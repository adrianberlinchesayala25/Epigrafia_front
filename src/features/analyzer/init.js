import { isRecordingSupported } from "../../scripts/audio.js";
import { recordAudioBlob } from "./audioCapture.js";
import { analyzeAudioBlob, checkBackendHealth } from "./backendClient.js";
import { getAnalyzerDom } from "./dom.js";
import { createPermissionsController } from "./permissionsModal.js";
import {
  renderAnalysisResult,
  setRecordingUi,
  setStatus,
  showSelectedFile,
} from "./resultRenderer.js";

export function initAnalyzerPage() {
  const dom = getAnalyzerDom();
  const permissions = createPermissionsController(dom);

  let isRecording = false;
  let micPermissionGranted = false;
  let backendAvailable = false;

  const ensureBackend = async () => {
    try {
      setStatus(dom, "Conectando con servidor...");
      const data = await checkBackendHealth();
      backendAvailable = data.status === "healthy";
      setStatus(dom, "Pulsa para analizar");
      return backendAvailable;
    } catch {
      backendAvailable = false;
      setStatus(dom, "Servidor no disponible");
      return false;
    }
  };

  const sendAndRender = async (audioBlob) => {
    const result = await analyzeAudioBlob(audioBlob);
    renderAnalysisResult(dom, result);
  };

  if (!isRecordingSupported() && dom.recordBtn) {
    dom.recordBtn.disabled = true;
    setStatus(dom, "Tu navegador no soporta grabación");
  }

  ensureBackend();

  dom.recordBtn?.addEventListener("click", async () => {
    if (isRecording) {
      return;
    }

    if (!micPermissionGranted) {
      const hasPermission = await permissions.checkMicPermission();
      if (!hasPermission) {
        const granted = await permissions.requestMicAccess();
        if (!granted) {
          return;
        }
      }
      micPermissionGranted = true;
    }

    try {
      isRecording = true;

      if (!backendAvailable) {
        setStatus(dom, "Conectando...");
        const connected = await ensureBackend();
        if (!connected) {
          throw new Error("Servidor no disponible. Inicia el backend en Render o local.");
        }
      }

      setRecordingUi(dom, true);
      setStatus(dom, "Grabando... (3 segundos)");
      const audioBlob = await recordAudioBlob(3);
      setStatus(dom, "Analizando audio con IA...");
      await sendAndRender(audioBlob);
      setStatus(dom, "Pulsa para analizar");
    } catch (error) {
      setStatus(dom, error.message || "Error al grabar");
    } finally {
      setRecordingUi(dom, false);
      isRecording = false;
    }
  });

  dom.audioFileInput?.addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    showSelectedFile(dom, file);

    try {
      if (!backendAvailable) {
        setStatus(dom, "Conectando...");
        const connected = await ensureBackend();
        if (!connected) {
          throw new Error("Servidor no disponible");
        }
      }

      setStatus(dom, "Analizando archivo...");
      await sendAndRender(file);
      setStatus(dom, "Pulsa para analizar");
    } catch (error) {
      setStatus(dom, error.message || "Error al procesar");
    }

    dom.audioFileInput.value = "";
  });
}
