import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Doctors } from "./pages/Doctors";
import { Specialities } from "./pages/Specialities";
import { Locations } from "./pages/Locations";
import { HealthPackages } from "./pages/HealthPackages";
import { Blogs } from "./pages/Blogs";
import { Events } from "./pages/Events";
import { InvestorRelations } from "./pages/InvestorRelations";
import { Contact } from "./pages/Contact";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { Dashboard } from "./pages/Dashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "doctors", Component: Doctors },
      { path: "specialities", Component: Specialities },
      { path: "locations", Component: Locations },
      { path: "health-packages", Component: HealthPackages },
      { path: "blogs", Component: Blogs },
      { path: "events", Component: Events },
      { path: "investor-relations", Component: InvestorRelations },
      { path: "contact", Component: Contact },
      { path: "login", Component: Login },
      { path: "signup", Component: Signup },
      { path: "dashboard", Component: Dashboard },
    ],
  },
]);
