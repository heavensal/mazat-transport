const mapsWindow = window;
let libraryPromise;
export function loadPlaces(key) {
  if (libraryPromise) return libraryPromise;
  libraryPromise = new Promise((resolve, reject) => {
    if (mapsWindow.google?.maps.importLibrary) return resolve();
    const script = document.createElement('script');
    const timer = window.setTimeout(
      () => reject(new Error('Maps timeout')),
      15000,
    );
    mapsWindow.mazatMapsReady = () => {
      clearTimeout(timer);
      resolve();
    };
    script.onerror = () => {
      clearTimeout(timer);
      reject(new Error('Maps unavailable'));
    };
    const params = new URLSearchParams({
      key,
      loading: 'async',
      callback: 'mazatMapsReady',
      v: 'weekly',
      language: 'fr',
      region: 'FR',
    });
    script.src = `https://maps.googleapis.com/maps/api/js?${params}`;
    script.async = true;
    document.head.append(script);
  }).then(() => mapsWindow.google.maps.importLibrary('places'));
  return libraryPromise;
}
