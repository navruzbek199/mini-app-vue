import { Route, Routes } from "react-router-dom";
import Navigation from "./Navigation";
import useTelegramWebAppInit from "../utils/telegramInit";
import { Home } from "./Home";
function App() {
  useTelegramWebAppInit();
  return (
    <div style={{ position: "relative", height: "100vh" }}>
      <div style={{ height: "100%", overflow: "auto" }}>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </div>

      <Navigation />
    </div>
  );
}

export default App;
