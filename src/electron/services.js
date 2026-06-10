const server = require('@neteasecloudmusicapienhanced/api/server')
const generateConfig = require('@neteasecloudmusicapienhanced/api/generateConfig')

//启动网易云音乐API
module.exports = async function startNeteaseMusicApi() {
  await generateConfig()
  await server.serveNcmApi({
    checkVersion: false,
    port: 36530,
  });
}