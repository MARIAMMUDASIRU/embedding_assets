import syrup from "./assets/images/Lemon Syrup (Korean-style Lemon Cheong).jpg";

function App() {
  return (
    <>
      <h1>Task: Different ways to embed images </h1>
      <img src={syrup} alt="Lemon syrup in a a jar" height={250} width={200} />
      <img />
    </>
  );
}

export default App;
