"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _index = require("../../utils/security/index.js");

var authenticate = function authenticate(req, res, next) {
  var reqHeader = req.headers.authorization;

  if (!reqHeader) {
    throw new Error("Token required", {
      cause: {
        status: 401
      }
    });
  }

  var token = reqHeader.split(" ")[1];

  if (!token) {
    throw new Error("Invalid Token", {
      cause: {
        status: 401
      }
    });
  }

  var decode = _index.jwtMethods.verifyToken(token);

  req.user = decode;
  next();
};

var _default = authenticate;
exports["default"] = _default;