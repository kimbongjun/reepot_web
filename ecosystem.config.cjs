// ecosystem.config.cjs
module.exports = {
  apps: [{
    name: 'reepot',
    script: './.output/server/index.mjs',
    env: {
      NODE_ENV: 'production',
      PORT: 3000,
    },
  }],
}
