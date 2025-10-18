// Props pour contrôler la lecture
interface ButtonsProps {
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  handleStop: () => void;
}

// Icons
import PlayIcon from "/icons/play.svg";
import PauseIcon from "/icons/pause.svg";
import StopIcon from "/icons/square.svg";
import PreviousIcon from "/icons/skip-back.svg";
import NextIcon from "/icons/skip-forward.svg";
import ShuffleIcon from "/icons/shuffle.svg";

export default function Buttons({
  isPlaying,
  setIsPlaying,
  handleStop,
}: ButtonsProps) {
  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };
  return (
    <div className="flex justify-center items-center space-x-4">
      {/* Bouton Shuffle */}
      <button className="cursor-pointer flex justify-center items-center w-16 h-16 text-white rounded-full shadow-xl bg-violet-400 hover:bg-violet-500 transition-colors duration-200 ease-in-out">
        <span className="flex justify-center items-center">
          <img src={ShuffleIcon} alt="Shuffle" className="w-6 h-6 invert" />
        </span>
      </button>

      {/* Bouton Previous */}
      <button className="cursor-pointer flex justify-center items-center w-16 h-16 text-white rounded-full shadow-xl bg-violet-400 hover:bg-violet-500 transition-colors duration-200 ease-in-out">
        <span className="flex justify-center items-center">
          <img src={PreviousIcon} alt="Previous" className="w-6 h-6 invert" />
        </span>
      </button>

      {/* Bouton Play/Pause - Plus gros */}
      <button
        onClick={handlePlayPause}
        className="cursor-pointer flex justify-center items-center w-24 h-24 text-white rounded-full shadow-xl bg-violet-400 hover:bg-violet-500 transition-all duration-160"
      >
        <span className="flex justify-center items-center">
          <img
            src={isPlaying ? PauseIcon : PlayIcon}
            alt={isPlaying ? "Pause" : "Play"}
            className="w-13 h-13 invert"
          />
        </span>
      </button>

      {/* Bouton Next */}
      <button className="cursor-pointer flex justify-center items-center w-16 h-16 text-white rounded-full shadow-xl bg-violet-400 hover:bg-violet-500 transition-colors duration-200 ease-in-out">
        <span className="flex justify-center items-center">
          <img src={NextIcon} alt="Next" className="w-6 h-6 invert" />
        </span>
      </button>

      {/* Bouton Stop */}
      <button
        onClick={handleStop}
        className="cursor-pointer flex justify-center items-center w-16 h-16 text-white rounded-full shadow-xl bg-violet-400 hover:bg-violet-500 transition-colors duration-200 ease-in-out"
      >
        <span className="flex justify-center items-center">
          <img src={StopIcon} alt="Stop" className="w-6 h-6 invert" />
        </span>
      </button>
    </div>
  );
}
