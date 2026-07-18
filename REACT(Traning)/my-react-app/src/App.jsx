import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ContactListPage from "./pages/ContactListPage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contacts" element={<ContactListPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;