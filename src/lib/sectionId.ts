/** Section anchor id derived from the block/component name, suffixed from the 2nd occurrence on. */
export function getSectionId(blockType: string, index?: number): string {
  const base = blockType
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()

  return index ? `${base}-${index}` : base
}
