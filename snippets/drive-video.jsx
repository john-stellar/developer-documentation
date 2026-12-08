export const DriveVideo = ({ id }) => (
  <div className="stellar-meeting-video">
    <iframe
      src={`https://drive.google.com/file/d/${id}/preview`}
      title="Meeting Playback Video"
      allow="autoplay; fullscreen"
      allowFullScreen
      loading="lazy"
    />
  </div>
);
