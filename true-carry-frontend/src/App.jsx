import { Routes, Route } from "react-router";
import HomePage from "./components/pages/HomePage";
import AboutPage from "./components/pages/AboutPage";
import BagPage from "./components/pages/BagPage";
import HistoryPage from "./components/pages/HistoryPage";
import LogPage from "./components/pages/LogPage";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";


function App() {
  return (
      <div id="body-container">
        <Header />
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/bag" element={<BagPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/log/:clubId" element={<LogPage />} />
        </Routes>
        <Footer />
      </div>
  )
}

export default App;
