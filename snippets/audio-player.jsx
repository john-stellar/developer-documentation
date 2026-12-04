export const AudioPlayer = ({ src }) => (
  <div className="stellar-meeting-audio">
    <div className="stellar-meeting-audio-label">
      <span aria-hidden="true">🎧</span> Audio Recording
    </div>
    <audio controls preload="metadata" aria-label="Audio recording">
      <source src={src} type="audio/mpeg" />
      Your browser does not support the audio element.
    </audio>
  </div>
);
