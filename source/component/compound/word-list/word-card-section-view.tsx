//

import {Relation, RelationTypeOf, Section} from "ogorasso";
import {ReactElement, useMemo} from "react";
import {create} from "/source/component/create";
import {useTrans} from "/source/hook/translation";
import {aria} from "/source/module/data";
import {toLatinNumeral} from "/source/util/misc";
import {WordCardEquivalentView} from "./word-card-equivalent-view";
import {WordCardInformationView} from "./word-card-information-view";
import {WordCardItem} from "./word-card-item";
import {WordCardRelationView} from "./word-card-relation-view";


export const WordCardSectionView = create(
  require("./word-card-section-view.scss"), "WordCardSectionView",
  function ({
    section,
    index,
    ...rest
  }: {
    section: Section<"word">,
    index: number,
    className?: string
  }): ReactElement {

    const {trans} = useTrans("wordList");

    const groupedRelations = useMemo(() => getGroupedRelations(section), [section]);

    return (
      <section styleName="root" {...rest}>
        <h3 styleName="label">{toLatinNumeral(index + 1)}</h3>
        <section styleName="equivalent">
          <h4 styleName="equivalent-title" {...aria({hidden: true})}>{trans("section.equivalent")}</h4>
          {section.equivalents.map((equivalent, index) => (!equivalent.hidden) && (
            <WordCardEquivalentView key={index} equivalent={equivalent} index={index}/>
          ))}
        </section>
        {section.informations.map((information, index) => (!information.hidden) && (
          <WordCardInformationView key={index} information={information} index={index}/>
        ))}
        {(groupedRelations.length > 0) && (
          <WordCardItem title={trans("information.relation")}>
            <dl styleName="relation">
              {groupedRelations.map(([type, relations], index) => (
                <WordCardRelationView key={type} type={type} relations={relations} index={index}/>
              ))}
            </dl>
          </WordCardItem>
        )}
        <div styleName="separator" {...aria({hidden: true})}/>
      </section>
    );

  }
);


function getGroupedRelations(section: Section<"word">): Array<[RelationTypeOf["word"], Array<Relation<"word">>]> {
  const groupedRelations = new Map<RelationTypeOf["word"], Array<Relation<"word">>>();
  for (const relation of section.relations) {
    const type = relation.type;
    if (groupedRelations.get(type) === undefined) {
      groupedRelations.set(type, []);
    }
    groupedRelations.get(type)!.push(relation);
  }
  return Array.from(groupedRelations);
}