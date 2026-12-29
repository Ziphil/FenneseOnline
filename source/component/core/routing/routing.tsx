//

import {ReactElement} from "react";
import {Route, createBrowserRouter, createRoutesFromElements} from "react-router";
import {RouterProvider} from "react-router/dom";
import {create} from "/source/component/create";
import {ErrorPage} from "/source/component/page/error-page";
import {TopPage} from "/source/component/page/top-page";
import {PUBLIC_PATH} from "/source/variable";
import {ToplevelRoute} from "./toplevel-route";


const router = createBrowserRouter(createRoutesFromElements(
  <Route path="/" element={<ToplevelRoute/>} errorElement={<ErrorPage/>}>
    <Route path="/" element={<TopPage/>}/>
  </Route>
), {basename: PUBLIC_PATH});


export const Routing = create(
  null, "Routing",
  function ({
  }: {
  }): ReactElement {

    return (
      <RouterProvider router={router}/>
    );

  }
);
