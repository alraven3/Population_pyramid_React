export default function PlayButton({ isPlaying, onToggle }) {
  return (
    <button className="play-button" onClick={onToggle}>
      {isPlaying ? "Pause" : "Play"}
    </button>
  );
}
