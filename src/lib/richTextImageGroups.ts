type LexicalNode = { type: string; [k: string]: unknown }

/**
 * Groups consecutive `upload` nodes in a lexical children array into synthetic
 * `uploadGroup` nodes of at most 2 images each, so a run of images renders as
 * side-by-side pairs with any odd one out taking the full width — instead of
 * each image stacking full-width on its own.
 */
export function groupRichTextImages<T extends LexicalNode>(children: T[]): LexicalNode[] {
  const result: LexicalNode[] = []
  let i = 0

  while (i < children.length) {
    const node = children[i]

    if (node.type !== 'upload') {
      result.push(node)
      i++
      continue
    }

    const run: T[] = []
    while (i < children.length && children[i].type === 'upload') {
      run.push(children[i])
      i++
    }

    for (let j = 0; j < run.length; j += 2) {
      const images = run.slice(j, j + 2)
      result.push({ type: 'uploadGroup', images, version: 1 })
    }
  }

  return result
}
