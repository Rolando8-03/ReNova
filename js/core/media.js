/* ==========================================================
   ReNova · Procesamiento de fotos (compresión a JPEG para guardar)
   Dueño: Colaborador 4 (Publicar + datos)
   ========================================================== */
(function () {
  const R = (window.ReNova = window.ReNova || {});
  R.ui = R.ui || {};

  /* Comprime una imagen a dataURL JPEG (para guardar en localStorage) */
  function compressImage(file, max = 720, q = 0.72) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const k = Math.min(1, max / Math.max(img.width, img.height));
          const cv = document.createElement('canvas');
          cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
          cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
          resolve(cv.toDataURL('image/jpeg', q));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  Object.assign(R.ui, { compressImage });
})();
