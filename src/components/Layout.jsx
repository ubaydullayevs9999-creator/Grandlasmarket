import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import ModalRoot from "./modals/ModalRoot";
import ScrollToTop from "./ScrollToTop";

export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ModalRoot />
    </>
  );
}
