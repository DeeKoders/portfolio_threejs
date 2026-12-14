import { useLayoutEffect } from "react";
import {
  createBrowserRouter,
  Navigate,
  Outlet,
  RouterProvider,
  ScrollRestoration,
  useLocation,
} from "react-router-dom";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import ProjectDetail from "./components/ProjectDetail";

// index.css scrolls smoothly, which suits menu links but not a change of page
const InstantPageScroll = () => {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const html = document.documentElement;
    html.style.scrollBehavior = "auto";
    getComputedStyle(html).scrollBehavior; // apply before ScrollRestoration scrolls
    const frame = requestAnimationFrame(() => (html.style.scrollBehavior = ""));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);
  return null;
};

const Layout = () => (
  <div className="relative z-0 bg-primary">
    <Navbar />
    <Outlet />
    {/* must stay before ScrollRestoration so its effect runs first */}
    <InstantPageScroll />
    <ScrollRestoration />
  </div>
);

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/projects/:slug", element: <ProjectDetail /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);

const App = () => <RouterProvider router={router} />;

export default App;
