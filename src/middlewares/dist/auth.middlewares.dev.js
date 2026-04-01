"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _tokenUtils = require("../utils/security/token.utils.js");

var authenticate = function authenticate(req, rex, next) {
  var reqHeader = req.headers.authorization;

  if (!reqHeader) {
    throw new error("Token required", {
      cause: {
        status: 401
      }
    });
  }

  var token = reqHeader.split(" ")[1];

  if (!token) {
    throw new error("Invalid Token", {
      cause: {
        status: 401
      }
    });
  }

  var decode = (0, _tokenUtils.verifyToken)(token);
  req.user = decode;
  next();
};

var _default = authenticate;
exports["default"] = _default;