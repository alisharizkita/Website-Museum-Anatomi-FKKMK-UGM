import { createBrowserRouter, Navigate } from "react-router";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import CollectionsPage from "./pages/CollectionsPage";
import CollectionDetailPage from "./pages/CollectionDetailPage";
import VisitPage from "./pages/VisitPage";
import VirtualTourPage from "./pages/VirtualTourPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/about",
    Component: AboutPage,
  },
  {
    path: "/collections",
    Component: CollectionsPage,
  },
  {
    path: "/collections/:id",
    Component: CollectionDetailPage,
  },
  {
    path: "/visit",
    Component: VisitPage,
  },
  {
    path: "/virtual-tour",
    Component: VirtualTourPage,
  },
  {
    path: "/contact",
    Component: ContactPage,
  },
  {
    path: "/education",
    element: <Navigate to="/virtual-tour" replace />,
  },
  {
    path: "*",
    Component: NotFoundPage,
  },
]);