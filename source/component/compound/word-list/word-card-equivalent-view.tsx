//

import {Equivalent} from "ogorasso";
import {ReactElement, ReactNode} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";


export const WordCardEquivalentView = create(
  require("./word-card-equivalent-view.scss"), "WordCardEquivalentView",
  function ({
    equivalent,
    index,
    ...rest
  }: {
    equivalent: Equivalent,
    index: number,
    className?: string
  }): ReactElement {

    const {trans} = useTrans("wordList");

    return (
      <div styleName="root" {...rest}>
        {equivalent.titles.map((title) => (
          <span styleName="category" key={title}>{title}</span>
        ))}
        {createTermNode(equivalent.termString)}
      </div>
    );

  }
);


export function createTermNode(termString: string): ReactNode {
  try {
    const regexp = new RegExp(/\[(.*?)\]\s*|⟨(.*?)⟩\s*|\((.*?)\)|～/, "g");
    const nodes = [];
    let index = 0;
    let matchCount = 0;
    for (const match of termString.matchAll(regexp)) {
      if (matchCount >= 100) {
        break;
      }
      const start = match.index;
      const end = match.index + match[0].length;
      nodes.push(<span key={nodes.length}>{termString.substring(index, start)}</span>);
      if (match[0].startsWith("[")) {
        nodes.push(<span styleName="structure" key={nodes.length}>{termString.substring(start, end)}</span>);
      } else if (match[0].startsWith("⟨")) {
        nodes.push(<span styleName="field" key={nodes.length}>{match[2]}</span>);
      } else if (match[0].startsWith("(")) {
        nodes.push(<span styleName="paren" key={nodes.length}>{termString.substring(start, end)}</span>);
      } else {
        nodes.push(<span styleName="wave" key={nodes.length}>{termString.substring(start, end)}</span>);
      }
      index = end;
      matchCount ++;
    }
    nodes.push(<span key={nodes.length}>{termString.substring(index)}</span>);
    return nodes;
  } catch (error) {
    return termString;
  }
}