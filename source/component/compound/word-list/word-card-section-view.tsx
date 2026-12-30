//

import {Relation, Section} from "ogorasso";
import {ReactElement, useMemo} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {aria} from "/source/module/data";
import {toLatinNumeral} from "/source/util/misc";
import {WordCardEquivalentView} from "./word-card-equivalent-view";
import {WordCardInformationView} from "./word-card-information-view";
import {WordCardRelationView} from "./word-card-relation-view";


export const WordCardSectionView = create(
  require("./word-card-section-view.scss"), "WordCardSectionView",
  function ({
    section,
    index,
    ...rest
  }: {
    section: Section,
    index: number,
    className?: string
  }): ReactElement {

    const {trans} = useTrans("wordList");

    const groupedRelations = useMemo(() => getGroupedRelations(section), [section]);

    return (
      <article styleName="root" {...rest}>
        <h3 styleName="label">{toLatinNumeral(index + 1)}</h3>
        <section styleName="equivalent">
          {section.equivalents.map((equivalent, index) => !equivalent.hidden && (
            <WordCardEquivalentView key={index} equivalent={equivalent} index={index}/>
          ))}
        </section>
        {section.informations.map((information, index) => !information.hidden && (
          <WordCardInformationView key={index} information={information} index={index}/>
        ))}
        {groupedRelations.length > 0 && (
          <section styleName="relation">
            <h4 styleName="relation-title">{trans("information.relation")}</h4>
            <dl styleName="relation-content">
              {groupedRelations.map(([title, relations], index) => (
                <WordCardRelationView key={title} title={title} relations={relations} index={index}/>
              ))}
            </dl>
          </section>
        )}
        <div styleName="separator" {...aria({hidden: true})}/>
      </article>
    );

  }
);


function getGroupedRelations(section: Section): Array<[string, Array<Relation>]> {
  const groupedRelations = new Map<string, Array<Relation>>();
  for (const relation of section.relations) {
    const title = relation.title;
    if (groupedRelations.get(title) === undefined) {
      groupedRelations.set(title, []);
    }
    groupedRelations.get(title)!.push(relation);
  }
  return Array.from(groupedRelations);
}