// mdast nodes carry `data.hProperties`, which mdast-util-to-hast copies onto
// the generated hast element. That package declares the field itself, but it
// is only a transitive dependency here, so the remark plugins in src/utils/
// declare the shape they actually use: string attributes, with `class` as a
// space-separated list.
import 'mdast';

declare module 'mdast' {
  interface Data {
    hProperties?: Record<string, string>;
  }
}
