//

import {ReactElement, ReactNode} from "react";
import {create} from "/source/component/create";


export const WordCardItem = create(
  require("./word-card-item.scss"), "WordCardItem",
  function ({
    title,
    children,
    ...rest
  }: {
    title: string,
    children: ReactNode,
    className?: string
  }): ReactElement {

    return (
      <section styleName="root" {...rest}>
        <h4 styleName="title">
          {title}
        </h4>
        <div styleName="content">
          {children}
        </div>
      </section>
    );

  }
);
