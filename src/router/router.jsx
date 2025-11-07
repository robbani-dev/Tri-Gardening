import { createBrowserRouter } from "react-router";
import Root from "../layouts/rootLayout/Root";

export const Router = createBrowserRouter([
    {
        path: "/",
        Component: Root
    }
])