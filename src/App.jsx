import { Routes, Route } from "react-router";
import Character from "./components/Character";
import CharacterDetails from "./components/CharacterDetails";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Character />} />
        <Route path="/CharacterDetails/:id" element={<CharacterDetails />} />
      </Routes>
    </>
  );
}

export default App;
