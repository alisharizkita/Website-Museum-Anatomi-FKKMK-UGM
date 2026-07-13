import { useEffect, useRef, useState } from 'react';
import { EquirectangularAdapter, Viewer } from '@photo-sphere-viewer/core';
import '@photo-sphere-viewer/core/index.css';
import {
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Maximize,
  Minimize,
  Navigation,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { siteImages } from '../data/siteImages';

type TourScene = {
  title: string;
  path: string;
  entryYawDeg: number;
  entryPitchDeg: number;
};

const GLOBAL_YAW_CORRECTION_DEG = 180;

const TOUR_SCENES: TourScene[] = [
  { title: 'Halaman Depan 1', path: '/panoramas/01-halaman-1.jpg', entryYawDeg: 0, entryPitchDeg: 0 },
  { title: 'Halaman Depan 2', path: '/panoramas/02-halaman-2.jpg', entryYawDeg: 0, entryPitchDeg: 0 },
  { title: 'Halaman Depan 3', path: '/panoramas/03-halaman-3.jpg', entryYawDeg: 0, entryPitchDeg: 0 },
  { title: 'Pintu Lobby', path: '/panoramas/04-pintu-lobby.jpg', entryYawDeg: 0, entryPitchDeg: 0 },
  { title: 'Lobby', path: '/panoramas/05-lobby.jpg', entryYawDeg: 0, entryPitchDeg: 0 },
  { title: 'Meja Resepsionis', path: '/panoramas/06-frontdesk.jpg', entryYawDeg: 0, entryPitchDeg: 0 },
  { title: 'Koridor 1', path: '/panoramas/07-koridor-1.jpg', entryYawDeg: 0, entryPitchDeg: 0 },
  { title: 'Pertigaan', path: '/panoramas/08-pertigaan.jpg', entryYawDeg: 0, entryPitchDeg: 0 },
  { title: 'Koridor 2', path: '/panoramas/09-koridor-2.jpg', entryYawDeg: 0, entryPitchDeg: 0 },
  { title: 'Pintu Museum', path: '/panoramas/10-pintu-museum.jpg', entryYawDeg: 0, entryPitchDeg: 0 },
  { title: 'Masuk Museum', path: '/panoramas/11-masuk-museum.jpg', entryYawDeg: 0, entryPitchDeg: 0 },
  { title: 'Masuk 1', path: '/panoramas/12-masuk-1.jpg', entryYawDeg: 0, entryPitchDeg: 0 },
  { title: 'Masuk 2', path: '/panoramas/13-masuk-2.jpg', entryYawDeg: 0, entryPitchDeg: 0 },
  { title: 'Tengah', path: '/panoramas/14-tengah.jpg', entryYawDeg: 0, entryPitchDeg: 0 },
  { title: 'Keluar 1', path: '/panoramas/15-keluar-1.jpg', entryYawDeg: 0, entryPitchDeg: 0 },
  { title: 'Keluar 2', path: '/panoramas/16-keluar-2.jpg', entryYawDeg: 0, entryPitchDeg: 0 },
  { title: 'Titik Akhir', path: '/panoramas/17-end.jpg', entryYawDeg: 0, entryPitchDeg: 0 },
];

function buildPanoData(image: HTMLImageElement) {
  return {
    fullWidth: image.naturalWidth,
    fullHeight: image.naturalHeight,
    croppedWidth: image.naturalWidth,
    croppedHeight: image.naturalHeight,
    croppedX: 0,
    croppedY: 0,
  };
}

function toDeg(value: number) {
  return `${value}deg`;
}

function getCorrectedYawDeg(sceneYawDeg: number) {
  const corrected = sceneYawDeg + GLOBAL_YAW_CORRECTION_DEG;
  return ((corrected % 360) + 360) % 360;
}

export default function VirtualTourPage() {
  const viewerContainerRef = useRef<HTMLDivElement | null>(null);
  const viewerRef = useRef<Viewer | null>(null);
  const previousSceneIndexRef = useRef(0);

  const [zoomLevel, setZoomLevel] = useState(50);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [viewerError, setViewerError] = useState<string | null>(null);
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [isSwitchingScene, setIsSwitchingScene] = useState(false);

  const activeScene = TOUR_SCENES[currentSceneIndex];

  useEffect(() => {
    if (!viewerContainerRef.current) {
      return;
    }

    const initialScene = TOUR_SCENES[0];

    const viewer = new Viewer({
      container: viewerContainerRef.current,
      panorama: initialScene.path,
      adapter: EquirectangularAdapter.withConfig({
        useXmpData: false,
        resolution: 32,
      }),
      panoData: buildPanoData,
      navbar: false,
      defaultZoomLvl: 50,
      defaultYaw: toDeg(getCorrectedYawDeg(initialScene.entryYawDeg)),
      defaultPitch: toDeg(initialScene.entryPitchDeg),
      mousemove: true,
      mousewheel: true,
      touchmoveTwoFingers: false,
      moveSpeed: 1,
      loadingTxt: 'Memuat panorama...',
    });

    viewerRef.current = viewer;

    const handleZoomUpdated = (event: any) => {
      setZoomLevel(Math.round(event.zoomLevel));
    };

    const handlePanoramaError = (event: any) => {
      setViewerError(event.error?.message ?? 'Panorama gagal dimuat. Cek folder public/panoramas.');
      setIsSwitchingScene(false);
    };

    const handleReady = () => {
      viewer.setOptions({
        mousemove: true,
        mousewheel: true,
      });
      setViewerError(null);
      setZoomLevel(Math.round(viewer.getZoomLevel()));
      setIsSwitchingScene(false);
    };

    viewer.addEventListener('zoom-updated', handleZoomUpdated);
    viewer.addEventListener('panorama-error', handlePanoramaError);
    viewer.addEventListener('ready', handleReady);

    return () => {
      viewer.removeEventListener('zoom-updated', handleZoomUpdated);
      viewer.removeEventListener('panorama-error', handlePanoramaError);
      viewer.removeEventListener('ready', handleReady);
      viewer.destroy();
      viewerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!viewerRef.current) {
      return;
    }

    const frame = requestAnimationFrame(() => {
      viewerRef.current?.autoSize();
    });

    return () => cancelAnimationFrame(frame);
  }, [isFullscreen]);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) {
      return;
    }

    const previousIndex = previousSceneIndexRef.current;
    if (currentSceneIndex === previousIndex) {
      return;
    }

    const scene = TOUR_SCENES[currentSceneIndex];
    let isCancelled = false;

    setIsSwitchingScene(true);
    setViewerError(null);

    viewer
      .setPanorama(scene.path, {
        transition: {
          effect: 'fade',
          rotation: false,
          speed: 800,
        },
        showLoader: false,
        panoData: buildPanoData,
        position: {
          yaw: toDeg(getCorrectedYawDeg(scene.entryYawDeg)),
          pitch: toDeg(scene.entryPitchDeg),
        },
      })
      .then(() => {
        if (isCancelled) {
          return;
        }

        previousSceneIndexRef.current = currentSceneIndex;
      })
      .catch((error: any) => {
        if (isCancelled) {
          return;
        }

        setViewerError(error?.message ?? 'Panorama gagal dimuat. Cek folder public/panoramas.');
        setCurrentSceneIndex(previousIndex);
      })
      .finally(() => {
        if (isCancelled) {
          return;
        }

        setIsSwitchingScene(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [currentSceneIndex]);

  const handleZoomIn = () => {
    viewerRef.current?.zoomIn();
  };

  const handleZoomOut = () => {
    viewerRef.current?.zoomOut();
  };

  const toggleFullscreen = () => {
    setIsFullscreen((prev) => !prev);
  };

  const goPrev = () => {
    setCurrentSceneIndex((prev) => Math.max(0, prev - 1));
  };

  const goNext = () => {
    setCurrentSceneIndex((prev) => Math.min(TOUR_SCENES.length - 1, prev + 1));
  };

  const isFirstScene = currentSceneIndex === 0;
  const isLastScene = currentSceneIndex === TOUR_SCENES.length - 1;

  return (
    <div className="min-h-screen flex flex-col">
      {!isFullscreen && <Header />}

      <main className="flex-1 flex flex-col">
        {!isFullscreen && (
          <section
            className="py-12 sm:py-16 page-intro"
            style={{
              backgroundImage:
                `linear-gradient(rgba(20, 40, 64, 0.72), rgba(30, 58, 95, 0.68)), url('${siteImages.virtualTour.header}')`,
              backgroundPosition: 'center 40%',
            }}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-4 page-intro-title">Tur Virtual 360°</h1>
              <p className="text-lg max-w-3xl page-intro-subtitle">
                Jelajahi museum langkah demi langkah. Gunakan tombol Next dan Back untuk berpindah antar titik panorama.
              </p>
            </div>
          </section>
        )}

        <section className={`flex-1 ${isFullscreen ? 'fixed inset-0 z-50 bg-neutral-900' : 'relative bg-white pt-6 sm:pt-8'}`}>
          <div className="relative w-full h-full min-h-[600px] bg-neutral-900">
            <div ref={viewerContainerRef} className="absolute inset-0 touch-none" />

            {viewerError && (
              <div className="absolute inset-0 z-20 bg-black/70 flex items-center justify-center p-6">
                <div className="max-w-lg rounded-lg bg-white p-6 shadow-2xl">
                  <h3 className="text-xl font-semibold text-neutral-900 mb-2">Panorama Belum Bisa Dimuat</h3>
                  <p className="text-sm text-neutral-700 mb-3">{viewerError}</p>
                  <p className="text-xs text-neutral-600">
                    Pastikan file ini ada: <code>public{activeScene.path}</code>
                  </p>
                </div>
              </div>
            )}

            <div className="absolute top-6 left-6 bg-white rounded-lg shadow-lg p-3 z-10 pointer-events-none">
              <div className="flex items-center gap-3">
                <Navigation size={18} className="text-primary" />
                <div>
                  <p className="text-xs text-neutral-600">Titik Panorama {currentSceneIndex + 1} / {TOUR_SCENES.length}</p>
                  <p className="text-sm font-semibold text-neutral-900">{activeScene.title}</p>
                </div>
              </div>
            </div>

            {isSwitchingScene && (
              <div className="absolute top-6 right-6 bg-white/95 text-neutral-800 text-xs px-3 py-2 rounded-lg shadow-md z-10 pointer-events-none">
                Memuat panorama...
              </div>
            )}

            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-xl p-2 flex items-center gap-2 z-10">
              <button
                onClick={goPrev}
                disabled={isFirstScene || isSwitchingScene}
                className="px-3 py-2.5 hover:bg-neutral-100 rounded-md transition-colors text-sm font-medium text-neutral-700 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1"
                aria-label="Titik panorama sebelumnya"
                type="button"
              >
                <ChevronLeft size={18} />
                Back
              </button>

              <div className="w-px h-6 bg-neutral-200 mx-1" />

              <button
                onClick={handleZoomOut}
                className="p-2.5 hover:bg-neutral-100 rounded-md transition-colors"
                aria-label="Perkecil tampilan"
                type="button"
              >
                <ZoomOut size={20} className="text-neutral-700" />
              </button>

              <div className="px-4 py-2 text-sm font-medium text-neutral-700 min-w-[60px] text-center border-x border-neutral-200">
                {zoomLevel}%
              </div>

              <button
                onClick={handleZoomIn}
                className="p-2.5 hover:bg-neutral-100 rounded-md transition-colors"
                aria-label="Perbesar tampilan"
                type="button"
              >
                <ZoomIn size={20} className="text-neutral-700" />
              </button>

              <div className="w-px h-6 bg-neutral-200 mx-1" />

              <button
                onClick={goNext}
                disabled={isLastScene || isSwitchingScene}
                className="px-3 py-2.5 hover:bg-neutral-100 rounded-md transition-colors text-sm font-medium text-neutral-700 disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1"
                aria-label="Titik panorama berikutnya"
                type="button"
              >
                Next
                <ChevronRight size={18} />
              </button>

              <div className="w-px h-6 bg-neutral-200 mx-1" />

              <button
                onClick={toggleFullscreen}
                className="p-2.5 hover:bg-neutral-100 rounded-md transition-colors"
                aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
                type="button"
              >
                {isFullscreen ? (
                  <Minimize size={20} className="text-neutral-700" />
                ) : (
                  <Maximize size={20} className="text-neutral-700" />
                )}
              </button>

              <button
                onClick={() => setShowHelp(true)}
                className="p-2.5 hover:bg-neutral-100 rounded-md transition-colors"
                aria-label="Bantuan"
                type="button"
              >
                <HelpCircle size={20} className="text-neutral-700" />
              </button>
            </div>
          </div>

          {showHelp && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center p-4 z-20">
              <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full p-8 relative">
                <button
                  onClick={() => setShowHelp(false)}
                  className="absolute top-4 right-4 p-2 hover:bg-neutral-100 rounded-md transition-colors"
                  aria-label="Tutup"
                  type="button"
                >
                  <X size={20} className="text-neutral-600" />
                </button>

                <h3 className="text-2xl font-semibold text-neutral-900 mb-6">Panduan Tur Virtual</h3>

                <div className="space-y-4 text-sm text-neutral-700">
                  <p>1. Untuk mengubah arah hadap, tekan keypad atau trackpad dulu sambil swipe.</p>
                  <p>2. Gunakan tombol Back dan Next untuk berpindah dari titik 1 sampai 17.</p>
                  <p>3. Alur panorama bergerak berurutan dari halaman depan hingga ke dalam museum.</p>
                  <p>4. Kontrol perbesar dan mode layar penuh tetap bisa dipakai di setiap titik.</p>
                </div>

                <div className="mt-6 pt-6 border-t border-neutral-200">
                  <button
                    onClick={() => setShowHelp(false)}
                    className="w-full bg-primary text-white px-6 py-3 rounded-md hover:bg-primary-light transition-colors font-medium"
                    type="button"
                  >
                    Mulai Jelajah
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>

        {!isFullscreen && (
          <section className="bg-neutral-50 py-12 sm:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg border border-neutral-200">
                  <h3 className="font-semibold text-neutral-900 mb-3">Alur Titik 1-17</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Rute virtual tour tersusun berurutan dari halaman depan hingga ke dalam museum.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg border border-neutral-200">
                  <h3 className="font-semibold text-neutral-900 mb-3">Kontrol Next dan Back</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Navigasi antar titik panorama memakai tombol Next dan Back agar pengunjung terasa berjalan masuk ke museum.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-lg border border-neutral-200">
                  <h3 className="font-semibold text-neutral-900 mb-3">Penyesuaian Arah Hadap</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Untuk mengubah arah hadap, tekan keypad atau trackpad dulu sambil swipe, lalu sudut pandang akan ikut berubah.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {!isFullscreen && <Footer />}
    </div>
  );
}
