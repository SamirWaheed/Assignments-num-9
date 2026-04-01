"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
Object.defineProperty(exports, "globalErrorHandler", {
  enumerable: true,
  get: function get() {
    return _errorHandler["default"];
  }
});
Object.defineProperty(exports, "authenticate", {
  enumerable: true,
  get: function get() {
    return _authMiddlewares["default"];
  }
});

var _errorHandler = _interopRequireDefault(require("./errors/error.handler.js"));

var _authMiddlewares = _interopRequireDefault(require("./auth/auth.middlewares.js"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }