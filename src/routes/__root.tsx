import { createRootRoute, Outlet } from "@tanstack/react-router";
import Header from "../app/layout/Header";
import Footer from "../app/layout/Footer";

function RootLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}


export const Route = createRootRoute({
  component: RootLayout,
});