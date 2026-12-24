import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import History from "./pages/History";
import TransactionDetail from "./pages/TransactionDetail";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import AuthPage from "./pages/AuthPage";
import { useAuth } from "./context/AuthContext";

export default function App() {
  const { session } = useAuth();

  if (!session?.token) return <AuthPage />;

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="riwayat" element={<History />} />
        <Route path="transaksi/:id" element={<TransactionDetail />} />
        <Route path="tentang" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
