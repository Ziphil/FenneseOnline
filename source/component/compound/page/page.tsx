//

import {ReactElement, ReactNode, useCallback} from "react";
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

    const handleTitleClick = useCallback(function (): void {
      window.scrollTo({top: 0});
    }, []);

    return (
      <>
        {showHeader && (
          <header styleName="header">
            <Link styleName="header-left" to="/" onClick={handleTitleClick}>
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
