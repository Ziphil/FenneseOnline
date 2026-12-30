//

import {Relation} from "ogorasso";
import {Fragment, ReactElement} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {WordCardAnchor} from "./word-card-anchor";


export const WordCardRelationView = create(
  require("./word-card-relation-view.scss"), "WordCardRelationView",
  function ({
    title,
    relations,
    index,
    ...rest
  }: {
    title: string,
    relations: Array<Relation>,
    index: number,
    className?: string
  }): ReactElement {

    const {trans} = useTrans("wordList");

    return (
      <div styleName="root" {...rest}>
        <dt styleName="title">{title}</dt>
        <dd styleName="content">
          {relations.map((relation, index) => (
            <Fragment key={index}>
              {(index > 0) && <span styleName="separator">, </span>}
              <WordCardAnchor styleName="link" href={`/?kind=exact&number=${relation.word.number}`}>
                {relation.word.spelling}
              </WordCardAnchor>
            </Fragment>
          ))}
        </dd>
      </div>
    );

  }
);
