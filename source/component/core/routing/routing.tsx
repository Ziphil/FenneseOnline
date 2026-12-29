//

import {ReactElement} from "react";
import {Route, createBrowserRouter, createRoutesFromElements} from "react-router";
import {RouterProvider} from "react-router/dom";
import {create} from "/source/component/create";
import {ErrorPage} from "/source/component/page/error-page";
import {ToplevelRoute} from "./toplevel-route";


const router = createBrowserRouter(createRoutesFromElements(
  <Route path="/" element={<ToplevelRoute/>} errorElement={<ErrorPage/>}>
    <Route path="/" lazy={() => import("/source/component/page/top-page")}/>
  </Route>
));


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
