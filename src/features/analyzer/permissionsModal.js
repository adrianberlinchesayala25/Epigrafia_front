export function createPermissionsController(dom) {
  const { micModal, micModalMessage, micModalAllow, micModalCancel } = dom;

  function showModal(message) {
    if (!micModal) {
      return;
    }
    if (message && micModalMessage) {
      micModalMessage.textContent = message;
    }
    micModal.classList.remove("hidden");
    micModal.classList.add("flex");
  }

  function hideModal() {
    if (!micModal) {
      return;
    }
    micModal.classList.add("hidden");
    micModal.classList.remove("flex");
  }

  micModalCancel?.addEventListener("click", hideModal);
  micModal?.addEventListener("click", (event) => {
    if (event.target === micModal) {
      hideModal();
    }
  });

  async function checkMicPermission() {
    try {
      const result = await navigator.permissions.query({ name: "microphone" });
      return result.state === "granted";
    } catch {
      return false;
    }
  }

  async function requestMicAccess() {
    return new Promise((resolve) => {
      showModal();

      micModalAllow?.addEventListener(
        "click",
        async () => {
          hideModal();
          try {
            const devices = await navigator.mediaDevices.enumerateDevices();
            const audioDevices = devices.filter((device) => device.kind === "audioinput");
            if (audioDevices.length === 0) {
              showModal("🎤 No se detectó ningún micrófono. Conecta un micrófono e intenta de nuevo.");
              resolve(false);
              return;
            }

            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            stream.getTracks().forEach((track) => track.stop());
            resolve(true);
          } catch (error) {
            const err = error;
            if (err.name === "NotAllowedError") {
              showModal("⚠️ Permiso denegado. Haz clic en el 🔒 de la barra de direcciones para habilitarlo.");
            } else if (err.name === "NotFoundError" || String(err.message).includes("Requested device not found")) {
              showModal("🎤 No se encontró micrófono. Conecta un micrófono y recarga la página.");
            } else if (err.name === "NotReadableError") {
              showModal("🔇 El micrófono está siendo usado por otra aplicación. Ciérrala e intenta de nuevo.");
            } else {
              showModal(`❌ Error: ${err.message}`);
            }
            resolve(false);
          }
        },
        { once: true },
      );

      micModalCancel?.addEventListener(
        "click",
        () => {
          resolve(false);
        },
        { once: true },
      );
    });
  }

  return {
    checkMicPermission,
    requestMicAccess,
  };
}
