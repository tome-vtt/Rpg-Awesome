// Install Dart Sass 1.108.2 and run this file after building the font.
const sass = require('sass');
const fs = require('node:fs');
const path = require('node:path');
const {fileURLToPath} = require('node:url');
process.chdir(__dirname);
for (const style of ['expanded', 'compressed']) {
  const sourceMap = style === 'expanded';
  const {css, sourceMap: map} = sass.compile('scss/rpg-awesome.scss', {
    style, sourceMap, silenceDeprecations: ['import','slash-div','global-builtin']
  });
  if (sourceMap) {
    map.sources = map.sources.map(url => path.relative(path.resolve('css'),fileURLToPath(url)).split(path.sep).join('/'));
    fs.writeFileSync('css/rpg-awesome.css.map',JSON.stringify(map)+'\n');
  }
  const suffix = sourceMap ? '\n/*# sourceMappingURL=rpg-awesome.css.map */\n' : '\n';
  fs.writeFileSync(sourceMap?'css/rpg-awesome.css':'css/rpg-awesome.min.css',css+suffix);
}
