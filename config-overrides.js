const path = require('path');

module.exports = function override(config, env) {
  // Add any webpack config overrides here
  return config;
};

// module.exports.devServer = function(configFunction) {
//   return function(proxy, allowedHost) {
//     const config = configFunction(proxy, allowedHost);
//     return {
//       ...config,
//       headers: {
//         'Access-Control-Allow-Origin': '*',
//       },
//       hot: true,
//       client: {
//         webSocketURL: {
//           hostname: 'localhost',
//           pathname: '/ws',
//           protocol: 'ws',
//         },
//         overlay: {
//           errors: true,
//           warnings: false,
//         },
//       },
//       webSocketServer: 'ws',
//     };
//   };
// };