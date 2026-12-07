import ReactPlayer from "react-player";

function VideoPlayer() {
  const vidUrl =
    "https://www.tiktok.com/player/v1/7716263667930549517?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1";

  return (
    <>
      <h1>React Player Example</h1>
      <ReactPlayer url={vidUrl} playing={false} volume={0.5} controls={true} />
    </>
  );
}

export default VideoPlayer;
