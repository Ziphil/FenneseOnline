//

import {AnchorHTMLAttributes, ReactElement, ReactNode} from "react";
import {ExtraProps} from "react-markdown";
import {Link} from "react-router";
import {create} from "/source/component/create";


export const MarkdownAnchor = create(
  null, "MarkdownAnchor",
  function ({
    href,
    node,
    children,
    ...rest
  }: {
    href?: string,
    children?: ReactNode
  } & AnchorHTMLAttributes<HTMLAnchorElement> & ExtraProps): ReactElement {

    return (
      <Link to={href ?? ""} {...rest}>
        {children}
      </Link>
    );

  },
  {memo: true}
);
