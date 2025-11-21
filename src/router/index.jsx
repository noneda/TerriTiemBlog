import { createBrowserRouter } from "react-router-dom";
import Layout from "@/app/layout";
import App from "@/app/assets/App";

const routes = createBrowserRouter([
  {
    Component: Layout,
    children: [{ index: true, Component: App }],
  },
]);

export default routes;
