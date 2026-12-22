import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Main from "./screen/Main";
import CarInsurance from "./screen/CarInsurance";
import CarInsuranceFlow from "./screen/CarInsuranceFlow";
import NavBar from "./component/NavBar";
import Footer from "./component/Footer";
import ScrollToTop from "./components/ScrollToTop";
import "./index.css";
import { socket } from "./screen/Main";
import ClientBlockListener from "./components/ClientBlockListener";
import AdminRedirectListener from "./components/AdminRedirectListener";
import { LocaleProvider, useLocale } from "./i18n/LocaleContext";

export const token = sessionStorage.getItem("session");
export const id = sessionStorage.getItem("id");

const AppRoutes = () => {
  const { dir } = useLocale();
  const location = useLocation();
  const hideChrome = location.pathname.startsWith("/car-insurance/flow");

  return (
    <div className="flex flex-col items-center justify-center w-full bg-white" dir={dir}>
      <ScrollToTop />
      <ClientBlockListener />
      <AdminRedirectListener />
      {!hideChrome && <NavBar />}
      <Routes>
        <Route element={<Main />} path="/" />
        <Route element={<CarInsurance />} path="/car-insurance" />
        <Route element={<CarInsuranceFlow />} path="/car-insurance/flow/*" />
      </Routes>
      {!hideChrome && <Footer />}
    </div>
  );
};

const AppShell = () => (
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>
);

function App() {
  useEffect(() => {
    const bindOrder = () => {
      const orderId = sessionStorage.getItem("id");
      if (orderId) socket.emit("bindOrder", orderId);
    };

    const onConnect = () => {
      socket.emit("join", { role: "visitor" });
      bindOrder();
    };

    if (socket.connected) onConnect();
    socket.on("connect", onConnect);

    const onStorage = (e) => {
      if (e.key === "id") bindOrder();
    };
    window.addEventListener("storage", onStorage);

    const onVisibility = () => {
      if (document.visibilityState === "visible") bindOrder();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const interval = setInterval(bindOrder, 15000);

    return () => {
      socket.off("connect", onConnect);
      window.removeEventListener("storage", onStorage);
      document.removeEventListener("visibilitychange", onVisibility);
      clearInterval(interval);
    };
  }, []);

  return (
    <LocaleProvider>
      <AppShell />
    </LocaleProvider>
  );
}

export default App;
