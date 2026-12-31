//

import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faAngleDown, faAngleUp} from "@fortawesome/sharp-light-svg-icons";
import {Word} from "ogorasso";
import {Fragment, ReactElement, useCallback, useState} from "react";
import {InflectionView} from "/source/component/compound/inflection-view";
import {WordLink} from "/source/component/compound/word-link";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {aria, data} from "/source/module/data";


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

    const [showInflection, setShowInflection] = useState(false);

    const toggleShowInflection = useCallback(() => {
      setShowInflection((showInflection) => !showInflection);
    }, []);

    const anatomyRelation = word.anatomy;
    const anatomy = word.anatomy?.toPlain() ?? null;

    return (
      <div styleName="root" {...rest}>
        <div styleName="top">
          <div styleName="information">
            <div styleName="label">
              {trans(`anatomy.${anatomyRelation?.kind ?? "unknown"}`)}
            </div>
            {(anatomy?.kind === "simplex") ? (
              <div styleName="list">
                <span styleName="list-item">
                  <span styleName="radical-symbol">√</span>
                  {anatomy.root.map((radical, index) => (
                    <Fragment key={index}>
                      {(index > 0) && <span styleName="radical-separator">‧</span>}
                      <span styleName="radical" className="sans">{radical}</span>
                    </Fragment>
                  ))}
                </span>
                <span styleName="list-plus">{" + "}</span>
                <span styleName="list-item">
                  <span>{trans(`patternSort.${anatomy.pattern.sort}`) + " "}</span>
                  <span>{trans(`patternType.${anatomy.pattern.type}`)}</span>
                  <span styleName="pattern-separator">-</span>
                  <span styleName="theme" className="sans">{anatomy.theme + "\u0302"}</span>
                </span>
                {(["prefixal", "infixal", "suffixal", "terminal"] as const).map((type) => (
                  anatomy.affixes[type].map((affix) => (
                    <Fragment key={affix}>
                      <span styleName="list-plus">{" + "}</span>
                      <span styleName="list-item" key={affix}>
                        <span styleName="affix-mark" className="mark">⁎</span>
                        <span styleName="affix" className="sans">{affix}</span>
                      </span>
                    </Fragment>
                  ))))}
              </div>
            ) : (anatomy?.kind === "exceptional") ? (
              <div styleName="list">
                <span styleName="list-item">
                  <span styleName="spelling" className="sans">{anatomy.spelling}</span>
                </span>
              </div>
            ) : (anatomyRelation?.kind === "compound") ? (
              <div styleName="list">
                {anatomyRelation.constituents.map((constituent, index) => (
                  <Fragment key={index}>
                    {(index > 0) && <span styleName="list-plus">{" + "}</span>}
                    <span styleName="list-item" key={index}>
                      <WordLink word={constituent} variant="subtle">{constituent.spelling}</WordLink>
                    </span>
                  </Fragment>
                ))}
              </div>
            ) : null}
          </div>
          <div styleName="control">
            {anatomy?.kind === "simplex" && (
              <button styleName="button" type="button" onClick={toggleShowInflection} {...aria({expanded: showInflection})}>
                {trans(`inflection.${showInflection ? "hide" : "show"}`)}
                <FontAwesomeIcon icon={showInflection ? faAngleUp : faAngleDown}/>
              </button>
            )}
          </div>
        </div>
        {anatomy?.kind === "simplex" && (
          <div styleName="table" {...data({shown: showInflection})}>
            <div styleName="table-inner">
              <InflectionView anatomy={anatomy}/>
            </div>
          </div>
        )}
      </div>
    );

  }
);
