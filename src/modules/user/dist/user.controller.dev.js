"use strict";

function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;

var _express = require("express");

var userService = _interopRequireWildcard(require("./user.service.js"));

var _index = require("../../middlewares/index.js");

function _getRequireWildcardCache() { if (typeof WeakMap !== "function") return null; var cache = new WeakMap(); _getRequireWildcardCache = function _getRequireWildcardCache() { return cache; }; return cache; }

function _interopRequireWildcard(obj) { if (obj && obj.__esModule) { return obj; } if (obj === null || _typeof(obj) !== "object" && typeof obj !== "function") { return { "default": obj }; } var cache = _getRequireWildcardCache(); if (cache && cache.has(obj)) { return cache.get(obj); } var newObj = {}; var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var key in obj) { if (Object.prototype.hasOwnProperty.call(obj, key)) { var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null; if (desc && (desc.get || desc.set)) { Object.defineProperty(newObj, key, desc); } else { newObj[key] = obj[key]; } } } newObj["default"] = obj; if (cache) { cache.set(obj, newObj); } return newObj; }

var userRouter = (0, _express.Router)();
userRouter.post('/signup', function _callee(req, res, next) {
  var result;
  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          console.log(req.body);
          _context.next = 3;
          return regeneratorRuntime.awrap(userService.signUp(req.body));

        case 3:
          result = _context.sent;
          return _context.abrupt("return", res.status(201).json({
            message: "User Created Successfully",
            result: result
          }));

        case 5:
        case "end":
          return _context.stop();
      }
    }
  });
});
userRouter.post('/login', function _callee2(req, res, next) {
  var result;
  return regeneratorRuntime.async(function _callee2$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          _context2.next = 2;
          return regeneratorRuntime.awrap(userService.login(req.body));

        case 2:
          result = _context2.sent;
          return _context2.abrupt("return", res.status(200).json({
            message: "User Login Successfully",
            token: result.token
          }));

        case 4:
        case "end":
          return _context2.stop();
      }
    }
  });
});
userRouter.patch('/update', _index.authenticate, function _callee3(req, res, next) {
  var usrId, result;
  return regeneratorRuntime.async(function _callee3$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          usrId = req.user.id;
          _context3.next = 3;
          return regeneratorRuntime.awrap(userService.updateUserInfo(usrId, req.body));

        case 3:
          result = _context3.sent;
          return _context3.abrupt("return", res.status(201).json({
            message: "Successfully",
            result: result
          }));

        case 5:
        case "end":
          return _context3.stop();
      }
    }
  });
});
userRouter["delete"]('/delete', _index.authenticate, function _callee4(req, res, next) {
  var usrId, result;
  return regeneratorRuntime.async(function _callee4$(_context4) {
    while (1) {
      switch (_context4.prev = _context4.next) {
        case 0:
          usrId = req.user.id;
          _context4.next = 3;
          return regeneratorRuntime.awrap(userService.deleteAccount(usrId));

        case 3:
          result = _context4.sent;
          return _context4.abrupt("return", res.status(200).json({
            message: " Delete User Successfully",
            result: result
          }));

        case 5:
        case "end":
          return _context4.stop();
      }
    }
  });
});
userRouter.get('/info', _index.authenticate, function _callee5(req, res, next) {
  var usrId, result;
  return regeneratorRuntime.async(function _callee5$(_context5) {
    while (1) {
      switch (_context5.prev = _context5.next) {
        case 0:
          usrId = req.user.id;
          _context5.next = 3;
          return regeneratorRuntime.awrap(userService.getUserInfo(usrId));

        case 3:
          result = _context5.sent;
          return _context5.abrupt("return", res.status(200).json({
            message: "Success",
            result: result
          }));

        case 5:
        case "end":
          return _context5.stop();
      }
    }
  });
});
userRouter.post('/manyUsers', function _callee6(req, res, next) {
  var result;
  return regeneratorRuntime.async(function _callee6$(_context6) {
    while (1) {
      switch (_context6.prev = _context6.next) {
        case 0:
          _context6.next = 2;
          return regeneratorRuntime.awrap(userService.manyUsers(req.body));

        case 2:
          result = _context6.sent;
          return _context6.abrupt("return", res.status(200).json({
            message: "Success",
            result: result
          }));

        case 4:
        case "end":
          return _context6.stop();
      }
    }
  });
});
var _default = userRouter;
exports["default"] = _default;