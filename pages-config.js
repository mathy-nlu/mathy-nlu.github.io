globalThis.MathyPages = Object.freeze({
  api: 'https://mathy-nlu.mathy-nlu-website.workers.dev/api/public/content',
  image: path => /^\/(media|assets)\//.test(path) ? 'https://mathy-nlu.mathy-nlu-website.workers.dev' + path : path
});