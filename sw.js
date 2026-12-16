const F=["lib/tesseract.min.js","lib/worker.min.js","./","index.html","manifest.json","lib/eng.traineddata.gz","lib/ind.traineddata.gz","lib/tesseract-core-lstm.wasm","lib/tesseract-core-lstm.wasm.js","lib/tesseract-core-simd-lstm.wasm","lib/tesseract-core-simd-lstm.wasm.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open('v1').then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
