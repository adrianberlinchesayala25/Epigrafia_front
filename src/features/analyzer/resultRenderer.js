import { ACCENT_LABELS, LANGUAGE_LABELS } from "./constants.js";

export function setStatus(dom, text) {
  if (dom.recordStatus) {
    dom.recordStatus.textContent = text;
  }
}

export function setRecordingUi(dom, recording) {
  if (recording) {
    dom.recordRing?.classList.add("animate-pulse", "scale-125");
    dom.recordIcon?.classList.add("animate-pulse");
    return;
  }
  dom.recordRing?.classList.remove("animate-pulse", "scale-125");
  dom.recordIcon?.classList.remove("animate-pulse");
}

export function showSelectedFile(dom, file) {
  if (!dom.fileName) {
    return;
  }
  dom.fileName.textContent = `📁 ${file.name}`;
  dom.fileName.classList.remove("hidden");
}

export function renderAnalysisResult(dom, result) {
  const langIdx = result.language_prediction;
  const langConf = result.language_confidence * 100;

  if (dom.languageValue) {
    dom.languageValue.textContent = LANGUAGE_LABELS[langIdx] || "Desconocido";
  }
  if (dom.languageConfidence) {
    dom.languageConfidence.textContent = `${langConf.toFixed(1)}%`;
    dom.languageConfidence.style.opacity = "1";
  }
  if (dom.languageBar) {
    dom.languageBar.style.width = `${langConf}%`;
  }

  if (result.accent_prediction !== null) {
    const accentIdx = result.accent_prediction;
    const accentConf = result.accent_confidence * 100;

    if (dom.accentValue) {
      dom.accentValue.textContent = ACCENT_LABELS[accentIdx] || "Desconocido";
    }
    if (dom.accentConfidence) {
      dom.accentConfidence.textContent = `${accentConf.toFixed(1)}%`;
      dom.accentConfidence.style.opacity = "1";
    }
    if (dom.accentBar) {
      dom.accentBar.style.width = `${accentConf}%`;
    }
  } else {
    if (dom.accentValue) {
      dom.accentValue.textContent = "Próximamente";
    }
    if (dom.accentConfidence) {
      dom.accentConfidence.style.opacity = "0.5";
    }
    if (dom.accentBar) {
      dom.accentBar.style.width = "0%";
    }
  }

  if (!result.spoofing) {
    if (dom.deepfakeValue) {
      dom.deepfakeValue.textContent = "No disponible";
    }
    if (dom.deepfakeConfidence) {
      dom.deepfakeConfidence.textContent = "—";
      dom.deepfakeConfidence.style.opacity = "0.5";
    }
    if (dom.deepfakeBar) {
      dom.deepfakeBar.style.width = "0%";
    }
    return;
  }

  const spoofing = result.spoofing;
  const spoofConf = spoofing.spoof_probability * 100;

  if (dom.deepfakeValue) {
    dom.deepfakeValue.textContent = spoofing.is_genuine ? "Humano" : "Artificial";
    dom.deepfakeValue.classList.toggle("text-green-400", spoofing.is_genuine);
    dom.deepfakeValue.classList.toggle("text-red-400", !spoofing.is_genuine);
  }

  if (dom.deepfakeConfidence) {
    dom.deepfakeConfidence.textContent = `${spoofConf.toFixed(1)}%`;
    dom.deepfakeConfidence.style.opacity = "1";

    if (spoofConf < 30) {
      dom.deepfakeConfidence.className = "px-3 py-1 text-sm font-semibold rounded-md bg-green-500/20 text-green-400";
    } else if (spoofConf < 70) {
      dom.deepfakeConfidence.className = "px-3 py-1 text-sm font-semibold rounded-md bg-yellow-500/20 text-yellow-400";
    } else {
      dom.deepfakeConfidence.className = "px-3 py-1 text-sm font-semibold rounded-md bg-red-500/20 text-red-400";
    }
  }

  if (dom.deepfakeBar) {
    dom.deepfakeBar.style.width = `${spoofConf}%`;
    if (spoofConf < 30) {
      dom.deepfakeBar.className = "h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full transition-all duration-700";
    } else if (spoofConf < 70) {
      dom.deepfakeBar.className = "h-full bg-gradient-to-r from-yellow-500 to-orange-400 rounded-full transition-all duration-700";
    } else {
      dom.deepfakeBar.className = "h-full bg-gradient-to-r from-pink-500 to-red-400 rounded-full transition-all duration-700";
    }
  }
}
