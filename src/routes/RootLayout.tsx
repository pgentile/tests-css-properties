import { Link, Outlet } from "@tanstack/react-router";
import MainLayout from "../components/MainLayout";

export default function RootLayout() {
  return (
    <MainLayout>
      <nav>
        <Link to="/">Home</Link>
      </nav>
      <main>
        <Outlet />
      </main>
    </MainLayout>
  );
}
