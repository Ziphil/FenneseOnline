//

import {Word} from "ogorasso";
import {Fragment, ReactElement} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";


export const WordCardAnatomyView = create(
  require("./word-card-anatomy-view.scss"), "WordCardAnatomyView",
  function ({
    word,
    ...rest
  }: {
    word: Word,
    className?: string
  }): ReactElement {

    const {trans} = useTrans("wordList");

    const anatomyRelation = word.anatomy;
    const anatomy = word.anatomy?.toPlain();

    return (
      <div styleName="root" {...rest}>
        <div styleName="label">
          {trans(`anatomy.${anatomy?.kind ?? "unknown"}`)}
        </div>
        {(anatomy?.kind === "simplex") ? (
          <div styleName="list">
            <div styleName="list-item">
              <span styleName="radical-symbol">√</span>
              {anatomy.root.map((radical, index) => (
                <Fragment key={index}>
                  {(index > 0) && <span styleName="radical-separator">‧</span>}
                  <span styleName="radical">{radical}</span>
                </Fragment>
              ))}
            </div>
            <div styleName="list-plus">+</div>
            <div styleName="list-item">
              <span>{trans(`pattern.${anatomy.pattern.type}`)}</span>
              <span styleName="pattern-separator">-</span>
              <span styleName="theme">{anatomy.theme + "\u0302"}</span>
            </div>
            {(["prefixal", "infixal", "suffixal", "terminal"] as const).map((type) => (
              anatomy.affixes[type].map((affix) => (
                <Fragment key={affix}>
                  <div styleName="list-plus">+</div>
                  <div styleName="list-item" key={affix}>
                    <span styleName="affix-mark">⁎</span>
                    <span styleName="affix">{affix}</span>
                  </div>
                </Fragment>
              ))))}
          </div>
        ) : (anatomy?.kind === "exceptional") ? (
          <div styleName="list">
            <div styleName="list-item">
              <span styleName="spelling">{anatomy.spelling}</span>
            </div>
          </div>
        ) : (anatomyRelation?.kind === "compound") ? (
          <div styleName="list">
            {anatomyRelation.constituents.map((constituent, index) => (
              <Fragment key={index}>
                {(index > 0) && <div styleName="list-plus">+</div>}
                <div styleName="list-item" key={index}>
                  <span styleName="spelling">{constituent.spelling}</span>
                </div>
              </Fragment>
            ))}
          </div>
        ) : null}
      </div>
    );

  }
);
