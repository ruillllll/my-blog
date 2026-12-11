const path = require('node:path');
const Hexo = require('hexo');

async function build() {
  const hexo = new Hexo(path.resolve(__dirname, '..'));
  await hexo.init();

  if (process.env.SITE_URL) {
    const siteUrl = new URL(process.env.SITE_URL);
    if (!['http:', 'https:'].includes(siteUrl.protocol) || siteUrl.search || siteUrl.hash) {
      throw new Error('SITE_URL must be an HTTP(S) URL without a query or fragment.');
    }

    const basePath = siteUrl.pathname.replace(/\/+$/, '');
    hexo.config.url = siteUrl.origin + basePath;
    hexo.config.root = basePath + '/';
  }

  try {
    await hexo.call('generate', { bail: true });
  } finally {
    await hexo.exit();
  }
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
