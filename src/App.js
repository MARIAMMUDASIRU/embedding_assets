import syrup from "./assets/images/Lemon Syrup (Korean-style Lemon Cheong).jpg";
import VideoPlayer from "./Video";

function App() {
  const stawberryCheongUrl =
    "https://i.pinimg.com/1200x/f7/9f/06/f79f067a7031aafaea387e513407207d.jpg";

  return (
    <>
      <h1>Task: Different ways to embed images </h1>
      <h2>1: Import from local directory Method</h2>
      <img src={syrup} alt="Lemon syrup in a a jar" height={250} width={200} />
      <h2>2: Require keyword method </h2>
      <img
        src={require("./assets/images/Asian Carrot Salad.jpg")}
        alt="Asian inspired salad"
        height={250}
        width={200}
      />
      <h2>3: Importing image using an external URL </h2>
      <img
        src={stawberryCheongUrl}
        alt="Strawberry syrup in a jar"
        height={250}
        width={200}
      />
      <VideoPlayer />
    </>
  );
}

export default App;
