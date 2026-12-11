const { createReadStream, readdirSync } = require('node:fs');
const { dirname, join } = require('node:path');
const katex = require('katex');

const mathEnabled = (post) => post.math === true || post.mathjax === true;
const escapeHtml = (value) => value.replace(/[&<>{}\n]/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '{': '&#123;', '}': '&#125;', '\n': '&#10;'
})[character]);

function renderMath(token, displayMode) {
  try {
    return katex.renderToString(token.text, {
      displayMode,
      maxExpand: 500,
      maxSize: 24,
      strict: 'ignore',
      throwOnError: true,
      trust: false
    });
  } catch (error) {
    if (!(error instanceof katex.ParseError)) throw error;
    return '<code class="katex-error" title="LaTeX 公式无法渲染">'
      + escapeHtml(token.raw.trim()) + '</code>';
  }
}

const inlineMath = {
  name: 'fieldnotesMathInline',
  level: 'inline',
  start(source) {
    if (!this.lexer.options.fieldnotesMath) return -1;
    return source.search(/\$(?=[^\s$])/);
  },
  tokenizer(source) {
    if (!this.lexer.options.fieldnotesMath) return;
    const match = /^\$(?![\s$])((?:\\[^\r\n]|[^\\$\r\n])+?)\$(?![\d$])/.exec(source);
    if (match && !/\s$/.test(match[1])) {
      return { type: inlineMath.name, raw: match[0], text: match[1] };
    }
  },
  renderer(token) {
    return renderMath(token, false);
  }
};

const displayMath = {
  name: 'fieldnotesMathDisplay',
  level: 'block',
  start(source) {
    if (!this.lexer.options.fieldnotesMath) return -1;
    return source.search(/^ {0,3}\$\$(?!\$)/m);
  },
  tokenizer(source) {
    if (!this.lexer.options.fieldnotesMath) return;
    const match = /^ {0,3}\$\$(?:[ \t]*\n([\s\S]*?)\n {0,3}\$\$|([^\n$]+?)\$\$)[ \t]*(?:\n|$)/.exec(source);
    const text = (match?.[1] ?? match?.[2])?.trim();
    if (text) return { type: displayMath.name, raw: match[0], text };
  },
  renderer(token) {
    return renderMath(token, true) + '\n';
  }
};

hexo.extend.filter.register('before_post_render', (post) => {
  if (mathEnabled(post)) post.markdown = { ...post.markdown, fieldnotesMath: true };
}, 5);

hexo.extend.filter.register('marked:extensions', (extensions) => {
  extensions.push(inlineMath, displayMath);
});

function localAsset(path, filename) {
  return { path, data: () => createReadStream(filename) };
}

hexo.extend.generator.register('fieldnotes-rendering-assets', (locals) => {
  const posts = locals.posts.toArray();
  const assets = [];
  if (posts.some(mathEnabled)) {
    const distribution = dirname(require.resolve('katex'));
    const fonts = join(distribution, 'fonts');
    assets.push(localAsset('vendor/katex/katex.min.css', join(distribution, 'katex.min.css')));
    assets.push(localAsset('vendor/katex/LICENSE.txt', join(distribution, '..', 'LICENSE')));
    for (const font of readdirSync(fonts)) {
      assets.push(localAsset('vendor/katex/fonts/' + font, join(fonts, font)));
    }
  }
  return assets;
});
