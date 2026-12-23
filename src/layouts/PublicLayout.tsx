import { Outlet, useLocation } from "react-router-dom";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

// Full-height pages that carry their own legal links instead of the footer
const pagesWithoutFooter = ["/login", "/register"];

/** Site header and footer shared by every public page. Pages render in <Outlet />. */
export function PublicLayout() {
  const { pathname } = useLocation();

  return (
    <>
      <Header />
      <main className="flex-1 pt-16">
        <Outlet />
      </main>
      {!pagesWithoutFooter.includes(pathname) && <Footer />}
    </>
  );
}
