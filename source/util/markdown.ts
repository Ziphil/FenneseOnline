//

import type {Parent, Root, RootContent} from "mdast";
import type {Data, Node} from "unist";
import {CONTINUE, SKIP, visit} from "unist-util-visit";
import type {VFile} from "vfile";
import {data} from "/source/module/data";


export function remarkCustomFont(): (tree: Root) => void {
  const plugin = function (tree: Root): void {
    visit(tree, (node) => {
      if ("type" in node && node.type as string === "dictionaryCustomFont") {
        return SKIP;
      } else {
        if (isParent(node)) {
          node.children = wrapCustomSpan(node.children);
        }
        return CONTINUE;
      }
    });
  };
  return plugin;
}

/** 文末の空白による強制改行を、通常の改行として扱います。
 * バックスラッシュによる強制改行はそのまま残します。*/
export function remarkIgnoreSpaceBreak(): (tree: Root, file: VFile) => void {
  const plugin = function (tree: Root, file: VFile): void {
    const source = String(file.value);
    visit(tree, "break", (node, index, parent) => {
      const offset = node.position?.start.offset;
      if (parent !== undefined && index !== undefined && offset !== undefined && source.charAt(offset) !== "\\") {
        parent.children.splice(index, 1, {type: "text", value: "\n"});
      }
    });
  };
  return plugin;
}

function wrapCustomSpan(children: Array<RootContent>): Array<RootContent> {
  const headChildren = [] as Array<RootContent>;
  let inside = false;
  let capturedContents = [] as Array<RootContent>;
  for (const child of children) {
    if (child.type === "text") {
      const value = child.value ?? "";
      let start = 0;
      for (let pos = 0 ; pos < value.length ; pos += 1) {
        const char = value.charAt(pos);
        if (!inside) {
          if (char === "{") {
            const before = value.slice(start, pos);
            if (before.length > 0) {
              headChildren.push({type: "text", value: before});
            }
            inside = true;
            capturedContents = [];
            start = pos + 1;
          }
        } else {
          if (char === "}") {
            const part = value.slice(start, pos);
            if (part.length > 0) {
              capturedContents.push({type: "text", value: part});
            }
            const child = {
              type: "dictionaryCustomFont",
              data: {
                hName: "span",
                hProperties: {
                  className: ["sans"],
                  ...data({target: "text"})
                }
              } as Data,
              children: capturedContents
            } as unknown as RootContent;
            headChildren.push(child);
            capturedContents = [];
            inside = false;
            start = pos + 1;
          }
        }
      }
      const rest = value.slice(start);
      if (rest.length > 0) {
        if (!inside) {
          headChildren.push({type: "text", value: rest});
        } else {
          capturedContents.push({type: "text", value: rest});
        }
      }
    } else {
      if (!inside) {
        headChildren.push(child);
      } else {
        capturedContents.push(child);
      }
    }
  }
  if (inside) {
    headChildren.push({type: "text", value: "{"});
    for (const content of capturedContents) {
      headChildren.push(content);
    }
    inside = false;
    capturedContents = [];
  }
  return headChildren;
}

function isParent(node: Node): node is Parent {
  return "children" in node && Array.isArray(node.children);
}
