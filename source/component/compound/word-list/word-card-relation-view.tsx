//

import {Relation, RelationTypeOf} from "ogorasso";
import {Fragment, ReactElement} from "react";
import {WordLink} from "/source/component/compound/word-link";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";


export const WordCardRelationView = create(
  require("./word-card-relation-view.scss"), "WordCardRelationView",
  function ({
    type,
    relations,
    index,
    ...rest
  }: {
    type: RelationTypeOf["word"],
    relations: Array<Relation<"word">>,
    index: number,
    className?: string
  }): ReactElement {

    const {trans} = useTrans("wordList");

    return (
      <div styleName="root" {...rest}>
        <dt styleName="title">
          {trans(`relationType.${type}`)}
        </dt>
        <dd styleName="content">
          {relations.map((relation, index) => (
            <Fragment key={index}>
              {(index > 0) && <span styleName="separator">, </span>}
              <WordLink word={relation.word}>
                {relation.word.spelling}
              </WordLink>
            </Fragment>
          ))}
        </dd>
      </div>
    );

  }
);
