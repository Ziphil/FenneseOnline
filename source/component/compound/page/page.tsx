//

import {ReactElement, ReactNode} from "react";
import {Link} from "react-router";
import {Logo} from "/source/component/atom/logo";
import {create} from "/source/component/create";
import {aria} from "/source/module/data";


export const Page = create(
  require("./page.scss"), "Page",
  function ({
    showHeader = true,
    children
  }: {
    showHeader?: boolean,
    children?: ReactNode
  }): ReactElement {

    return (
      <>
        {showHeader && (
          <header styleName="header">
            <Link styleName="header-left" to="/">
              <Logo styleName="logo" {...aria({hidden: true})}/>
              <h1 styleName="title">Легурашшо</h1>
            </Link>
          </header>
        )}
        <main styleName="main">
          <div styleName="inner">
            {children}
          </div>
        </main>
      </>
    );

  }
);
