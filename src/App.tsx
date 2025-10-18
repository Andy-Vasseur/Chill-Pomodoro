// Components
import Buttons from "./components/Buttons";
import ReactPlayer from "react-player";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Assets
import WallpaperBG from "/wallpaperbg.mp4";

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPomodoro, setShowPomodoro] = useState(false);
  // Durée du Pomodoro en minutes
  const [pomodoroDuration, setPomodoroDuration] = useState(25);
  // Temps restant en secondes
  const [remainingTime, setRemainingTime] = useState(pomodoroDuration * 60);

  // Format mm:ss
  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  // Met à jour le temps restant quand la durée change (si pas en lecture)
  useEffect(() => {
    if (!isPlaying) {
      setRemainingTime(pomodoroDuration * 60);
    }
  }, [pomodoroDuration, isPlaying]);

  // Timer principal : décrémente chaque seconde quand isPlaying
  useEffect(() => {
    let interval: number | undefined;
    if (isPlaying && remainingTime > 0) {
      interval = window.setInterval(() => {
        setRemainingTime((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    // Arrêt automatique quand le timer atteint zéro
    if (remainingTime === 0 && isPlaying) {
      setIsPlaying(false);
    }
    return () => {
      if (interval) window.clearInterval(interval);
    };
  }, [isPlaying, remainingTime]);

  // Fonction Stop pour reset le timer
  const handleStop = () => {
    setIsPlaying(false);
    setRemainingTime(pomodoroDuration * 60);
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-gradient-to-b from-gray-900 to-gray-800">
      {/* Vidéo de fond */}
      <video
        className="fixed top-1/2 left-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover z-0"
        src={WallpaperBG}
        autoPlay
        loop
        muted
      ></video>
      {/* Audio YouTube */}
      {/* Audio YouTube via ReactPlayer */}
      <ReactPlayer
        src="https://www.youtube.com/watch?v=jfKfPfyJRdk"
        playing={isPlaying}
        controls={false}
        width="0px"
        height="0px"
        volume={0.5}
        loop={true}
        style={{ display: "none" }}
      />
      {/* Bouton '?' Pomodoro en haut à droite */}
      <button
        onClick={() => setShowPomodoro(true)}
        className="fixed top-6 right-6 z-50 cursor-pointer flex justify-center items-center w-10 h-10 text-violet-500 bg-white rounded-full shadow-xl border border-violet-400 hover:bg-violet-100 transition-colors duration-200 ease-in-out"
        title="Qu'est-ce que le Pomodoro ?"
      >
        <span className="text-2xl font-bold">?</span>
      </button>

      {/* Overlay sombre et explication Pomodoro au centre avec animation */}
      <AnimatePresence>
        {showPomodoro && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/90 bg-opacity-60 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.div
              className="fixed inset-0 flex items-center justify-center z-50"
              initial={{ opacity: 0, scale: 0.7, y: 0 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: 0 }}
              transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
            >
              <div className="bg-white bg-opacity-95 rounded-xl shadow-2xl p-8 max-w-lg text-gray-900 text-center border-2 border-violet-400">
                <h2 className="text-2xl font-bold mb-4">
                  Qu'est-ce que la méthode Pomodoro ?
                </h2>
                <p className="mb-2 text-lg">
                  La méthode Pomodoro est une technique de gestion du temps qui
                  consiste à travailler par intervalles de 25 minutes, appelés
                  "pomodoros", suivis d'une courte pause de 5 minutes. Après 4
                  pomodoros, prenez une pause plus longue (15-30 minutes).
                </p>
                <p className="mb-4 text-md">
                  Le principe : se concentrer intensément pendant chaque
                  pomodoro, puis se détendre pendant les pauses pour améliorer
                  la productivité et éviter la fatigue.
                </p>
                <button
                  className="cursor-pointer mt-2 px-4 py-2 bg-violet-400 text-white rounded hover:bg-violet-500 transition-colors duration-200 ease-in-out"
                  onClick={() => setShowPomodoro(false)}
                >
                  Fermer
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {/* Pomodoro UI */}
      <div className="fixed bottom-32 z-10 flex flex-col justify-center items-center w-full text-white">
        <div className="p-4 w-full text-black rounded-sm flex flex-col items-center">
          {/* Timer sans animation ni état de position */}
          <div className="flex flex-col items-center" style={{ minHeight: 80 }}>
            <div className="mb-4 text-5xl font-bold text-white drop-shadow-lg">
              {formatTime(remainingTime)}
            </div>
          </div>
          {/* Bloc sélection, animé en opacité + slide plus marqué */}
          <AnimatePresence>
            {!isPlaying && (
              <motion.div
                key="select-block"
                className="mb-6 w-full max-w-xs flex flex-col items-center"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{
                  duration: 0.6,
                  ease: "easeInOut",
                  delay: isPlaying ? 0 : 0,
                }}
              >
                <div className="mb-2 text-violet-100 font-semibold">
                  Durée du Pomodoro :
                </div>
                <div className="flex gap-2 flex-wrap justify-center mb-4">
                  {[15, 20, 25, 30, 45].map((duration) => (
                    <button
                      key={duration}
                      onClick={() => setPomodoroDuration(duration)}
                      disabled={isPlaying}
                      className={`px-4 py-2 rounded-full font-bold border transition-colors duration-150
                        ${
                          pomodoroDuration === duration
                            ? "bg-violet-500 text-white border-violet-700 shadow"
                            : "bg-white text-violet-700 border-violet-300 hover:bg-violet-100"
                        }
                        ${
                          isPlaying
                            ? "opacity-60 cursor-not-allowed"
                            : "hover:border-violet-500"
                        }`}
                    >
                      {duration} min
                    </button>
                  ))}
                </div>
                <label
                  htmlFor="pomodoro-slider"
                  className="mb-2 text-violet-100 font-semibold"
                >
                  Ou glissez pour choisir
                </label>
                <input
                  id="pomodoro-slider"
                  type="range"
                  min={0}
                  max={4}
                  step={1}
                  value={[15, 20, 25, 30, 45].indexOf(pomodoroDuration)}
                  onChange={(e) =>
                    setPomodoroDuration(
                      [15, 20, 25, 30, 45][Number(e.target.value)]
                    )
                  }
                  className="w-full accent-violet-500"
                  disabled={isPlaying}
                />
                <div className="flex w-full justify-between text-xs mt-1 text-violet-200">
                  {[15, 20, 25, 30, 45].map((d) => (
                    <span
                      key={d}
                      className={
                        pomodoroDuration === d
                          ? "font-bold text-violet-400"
                          : ""
                      }
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {/* Boutons */}
          <Buttons
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            handleStop={handleStop}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
