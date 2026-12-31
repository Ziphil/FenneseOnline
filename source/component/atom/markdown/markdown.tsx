/* eslint-disable quote-props, @typescript-eslint/naming-convention */

import {ReactElement} from "react";
import ReactMarkdown, {Options as MarkdownOption, defaultUrlTransform} from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkSupsub from "remark-supersub";
import type {Pluggable} from "unified";
import {create} from "/source/component/create";
import {AdditionalProps} from "/source/module/data";
import {remarkCustomFont, remarkIgnoreSpaceBreak} from "/source/util/markdown";
import {MarkdownAnchor} from "./markdown-anchor";


export const Markdown = create(
  require("./markdown.scss"), "Markdown",
  function ({
    skipHtml = false,
    allowedElements = null,
    disallowedElements = null,
    components = {},
    rehypePlugins = [],
    remarkPlugins = [],
    children,
    ...rest
  }: {
    skipHtml?: boolean,
    allowedElements?: Array<string> | null,
    disallowedElements?: Array<string> | null,
    components?: NonNullable<MarkdownOption["components"]>,
    rehypePlugins?: Array<Pluggable>,
    remarkPlugins?: Array<Pluggable>,
    children: string,
    className?: string
  } & AdditionalProps): ReactElement | null {

    return (
      <div styleName="root" {...rest}>
        <ReactMarkdown
          allowedElements={allowedElements}
          disallowedElements={disallowedElements}
          skipHtml={skipHtml}
          components={{a: MarkdownAnchor, ...components}}
          urlTransform={transformUrl}
          rehypePlugins={rehypePlugins}
          remarkPlugins={[[remarkGfm, {singleTilde: false}], remarkIgnoreSpaceBreak, remarkSupsub, remarkCustomFont, ...remarkPlugins]}
        >
          {children}
        </ReactMarkdown>
      </div>
    );

  }
);


function transformUrl(url: string): string {
  const nextUrl = decodeUrl(defaultUrlTransform(url));
  if (nextUrl.startsWith("@")) {
    const name = nextUrl.substring(1);
    if (name.startsWith("#")) {
      const number = name.substring(1);
      return `/?kind=exact&number=${encodeURIComponent(number)}`;
    } else {
      return `/?text=${encodeURIComponent(name)}&mode=spelling&type=exact`;
    }
  } else {
    return nextUrl;
  }
}

function decodeUrl(url: string): string {
  if (url.startsWith("@")) {
    if (!url.includes("%")) {
      return url;
    } else {
      try {
        return decodeURIComponent(url);
      } catch {
        return url;
      }
    }
  } else if (url.startsWith("%40")) {
    try {
      const decodedUrl = decodeURIComponent(url);
      return (decodedUrl.startsWith("@")) ? decodedUrl : url;
    } catch {
      return url;
    }
  } else {
    return url;
  }
}
