"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.verifyToken = exports.createToken = void 0;

var _jsonwebtoken = _interopRequireDefault(require("jsonwebtoken"));

var _envConfig = require("../../config/env.config.js");

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var key = _envConfig.token.TOKEN_KEY;

var createToken = function createToken(payload) {
  return _jsonwebtoken["default"].sign(payload, key, {
    expiresIn: "".concat(1, "hour")
  });
};

exports.createToken = createToken;

var verifyToken = function verifyToken(token) {
  return _jsonwebtoken["default"].verify(token, key, {});
};

exports.verifyToken = verifyToken;