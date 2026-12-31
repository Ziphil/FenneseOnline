//

import {SimpleWord} from "ogorasso";
import {AnchorHTMLAttributes, ReactElement, ReactNode} from "react";
import {ExtraProps} from "react-markdown";
import {Link} from "react-router";
import {create} from "/source/component/create";
import {data} from "/source/module/data";


export const WordLink = create(
  require("./word-link.scss"), "WordLink",
  function ({
    word,
    variant = "normal",
    children,
    ...rest
  }: {
    word: SimpleWord,
    variant?: "normal" | "subtle",
    children?: ReactNode
  } & AnchorHTMLAttributes<HTMLAnchorElement> & ExtraProps): ReactElement {

    return (
      <Link styleName="root" className="sans" to={`/?kind=exact&number=${word.number}`} {...data({variant})} {...rest}>
        {children}
      </Link>
    );

  }
);
