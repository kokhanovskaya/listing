import "./App.css";
import { items } from "./data";
import Listing from "./components/Listing";

function App() {
  return (
    <>
      <Listing items={items} />
    </>
  );
}

export default App;
