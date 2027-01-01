//

import {Equivalent} from "ogorasso";
import {ReactElement, ReactNode, useMemo} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";


export const WordCardEquivalentView = create(
  require("./word-card-equivalent-view.scss"), "WordCardEquivalentView",
  function ({
    equivalent,
    index,
    ...rest
  }: {
    equivalent: Equivalent<"word">,
    index: number,
    className?: string
  }): ReactElement {

    const {trans} = useTrans("wordList");

    const [category, subcategory] = equivalent.type;

    return (
      <div styleName="root" {...rest}>
        {(category) && (
          <span styleName="category">{trans(`category.${category}`)}</span>
        )}
        {(subcategory) && (
          <span styleName="category">{trans(`subcategory.${subcategory}`)}</span>
        )}
        {(equivalent.genre) && (
          <span styleName="genre">{equivalent.genre}</span>
        )}
        {useMemo(() => createTermNode(equivalent.termString), [equivalent.termString])}
      </div>
    );

  }
);


function createTermNode(termString: string): ReactNode {
  try {
    const regexp = new RegExp(/\[(.*?)\]\s*|\((.*?)\)|～/, "g");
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
        const structureNode = createStructureTermNode(match[0]);
        nodes.push(<span styleName="structure" key={nodes.length}>{structureNode}</span>);
      } else if (match[0].startsWith("(")) {
        nodes.push(<span styleName="paren" key={nodes.length}>{match[0]}</span>);
      } else if (match[0] === "～") {
        nodes.push(<span styleName="wave" key={nodes.length}>{match[0]}</span>);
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

function createStructureTermNode(structureString: string): ReactNode {
  try {
    const regexp = new RegExp(/(В?)[ЕХСМТИ](′?)/, "g");
    const nodes = [];
    let index = 0;
    let matchCount = 0;
    for (const match of structureString.matchAll(regexp)) {
      if (matchCount >= 100) {
        break;
      }
      const start = match.index;
      const end = match.index + match[0].length;
      nodes.push(<span key={nodes.length}>{structureString.substring(index, start)}</span>);
      nodes.push(<var styleName="structure-variable" key={nodes.length}>{match[0]}</var>);
      index = end;
      matchCount ++;
    }
    nodes.push(<span key={nodes.length}>{structureString.substring(index)}</span>);
    return nodes;
  } catch (error) {
    return structureString;
  }
}