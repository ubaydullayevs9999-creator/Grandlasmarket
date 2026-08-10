import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ModalProvider } from "./context/ModalContext";
import { LanguageProvider } from "./context/LanguageContext";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import CategoryPage from "./pages/CategoryPage";
import ProductPage from "./pages/ProductPage";
import AboutPage from "./pages/AboutPage";
import ContactsPage from "./pages/ContactsPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import DeliveryPage from "./pages/DeliveryPage";
import PaymentPage from "./pages/PaymentPage";
import PriceListPage from "./pages/PriceListPage";
import NewsPage from "./pages/NewsPage";
import ArticlePage from "./pages/ArticlePage";
import SalePage from "./pages/SalePage";
import ReviewsPage from "./pages/ReviewsPage";
import CalculatorPage from "./pages/CalculatorPage";
import GuaranteesPage from "./pages/GuaranteesPage";

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
      <ModalProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/catalog/:slug" element={<CategoryPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/delivery" element={<DeliveryPage />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="/price-list" element={<PriceListPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/news/:id" element={<ArticlePage />} />
            <Route path="/sale" element={<SalePage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/calculator" element={<CalculatorPage />} />
            <Route path="/guarantees" element={<GuaranteesPage />} />
          </Route>
        </Routes>
      </ModalProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
