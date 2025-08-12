import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import Home from "./pages/Home";
import PrayerPeriod from "./pages/PrayerPeriod";
import { GlobalStyles } from "./styles/global";
import { theme } from "./styles/theme";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/period/:periodId" element={<PrayerPeriod />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
