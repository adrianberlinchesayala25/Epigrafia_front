export function getAnalyzerDom() {
  return {
    recordBtn: document.getElementById("recordBtn"),
    recordRing: document.getElementById("recordRing"),
    recordIcon: document.getElementById("recordIcon"),
    recordStatus: document.getElementById("recordStatus"),
    audioFileInput: document.getElementById("audioFileInput"),
    fileName: document.getElementById("fileName"),
    languageValue: document.getElementById("languageValue"),
    languageConfidence: document.getElementById("languageConfidence"),
    languageBar: document.getElementById("languageBar"),
    accentValue: document.getElementById("accentValue"),
    accentConfidence: document.getElementById("accentConfidence"),
    accentBar: document.getElementById("accentBar"),
    deepfakeValue: document.getElementById("deepfakeValue"),
    deepfakeConfidence: document.getElementById("deepfakeConfidence"),
    deepfakeBar: document.getElementById("deepfakeBar"),
    micModal: document.getElementById("micModal"),
    micModalMessage: document.getElementById("micModalMessage"),
    micModalAllow: document.getElementById("micModalAllow"),
    micModalCancel: document.getElementById("micModalCancel"),
  };
}
