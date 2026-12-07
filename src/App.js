import syrup from "./assets/images/Lemon Syrup (Korean-style Lemon Cheong).jpg";

function App() {
  return (
    <>
      <h1>Task: Different ways to embed images </h1>
      <h2>1: Import Method</h2>
      <img src={syrup} alt="Lemon syrup in a a jar" height={250} width={200} />
      <h2>2: Require keyword method </h2>
      <img
        src={require("./assets/images/Asian Carrot Salad.jpg")}
        alt="Asian inspired salad"
        height={250}
        width={200}
      />
    </>
  );
}

export default App;
