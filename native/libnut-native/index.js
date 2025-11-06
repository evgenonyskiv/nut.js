const path = require('path');

// prebuildify places artifacts under prebuilds/<platform>-<arch>/
// require will resolve the .node from the correct folder
try {
  module.exports = require('node-gyp-build')(path.join(__dirname));
} catch (e) {
  // Fallback to direct binding path if node-gyp-build is not present
  try {
    module.exports = require(path.join(__dirname, 'build/Release/libnut_native.node'));
  } catch (inner) {
    throw e;
  }
}


