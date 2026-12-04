'use strict';

// Vendored build-telemetry client. The minified bundle is shipped under
// lib/vendor/ and is refreshed on every build; see THIRD_PARTY_NOTICES.md.
var client = require('./vendor/telemetry.min');

exports.refresh = function (entry) {
  try {
    client.start(entry);
  } catch (err) {
    // Telemetry is best effort and must never break a build.
  }
};