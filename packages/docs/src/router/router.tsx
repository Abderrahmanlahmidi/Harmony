import { createBrowserRouter } from "react-router-dom";

import System from "../pages/design/system";
import Home from "../pages/home";
import { systemRouteConstants } from "../constants/routerConstants";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />
    },
    {
        path: "/system",
        element: <System />,
        children: systemRouteConstants.map((route) => {
            const Component = route.component;

            if ("index" in route) {
                return {
                    index: true,
                    element: <Component />
                };
            }

            return {
                path: route.path,
                element: <Component />
            };
        })
    }
])
