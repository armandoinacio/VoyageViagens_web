import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import { Toaster } from "sonner";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import ChatbotWidget from "./components/common/ChatbotWidget";
import { AuthProvider } from "./context/AuthContext";

import Home from "./pages/Home";
import Packages from "./pages/Packages";
import PackageDetail from "./pages/PackageDetail";
import Booking from "./pages/Booking";
import CheckoutSuccess from "./pages/CheckoutSuccess";
import CheckoutCancel from "./pages/CheckoutCancel";
import Quote from "./pages/Quote";
import Corporate from "./pages/Corporate";
import Groups from "./pages/Groups";
import Services from "./pages/Services";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyAccount from "./pages/MyAccount";
import AuthCallback from "./pages/AuthCallback";
import Agents from "./pages/Agents";

function AppRouter() {
  const location = useLocation();
  // Handle Emergent Google Auth return (fragment-based session_id) BEFORE normal routing
  if (location.hash?.includes("session_id=")) {
    return <AuthCallback />;
  }
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pacotes" element={<Packages />} />
        <Route path="/pacotes/:id" element={<PackageDetail />} />
        <Route path="/reservar/:id" element={<Booking />} />
        <Route path="/checkout/sucesso" element={<CheckoutSuccess />} />
        <Route path="/checkout/cancelado" element={<CheckoutCancel />} />
        <Route path="/orcamento" element={<Quote />} />
        <Route path="/empresas" element={<Corporate />} />
        <Route path="/grupos" element={<Groups />} />
        <Route path="/servicos" element={<Services />} />
        <Route path="/equipa" element={<Agents />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registo" element={<Register />} />
        <Route path="/minha-conta" element={<MyAccount />} />
        <Route path="/dashboard" element={<MyAccount />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
      <ChatbotWidget />
    </>
  );
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <AuthProvider>
          <AppRouter />
          <Toaster position="top-center" richColors />
        </AuthProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
