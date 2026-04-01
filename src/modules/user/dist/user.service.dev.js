"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.signUp = signUp;
exports.login = login;
exports.updateUserInfo = updateUserInfo;
exports.deleteAccount = deleteAccount;
exports.getUserInfo = getUserInfo;
exports.manyUsers = manyUsers;

var _index = require("../../database/models/index.js");

var _index2 = require("../../utils/security/index.js");

/* 
    -read data
    - check isUser exist
    -handel error 
    -create new doc with new user
*/
function signUp(body) {
  var firstName, midName, lastName, userEmail, userPassword, userPhone, userAge, isExist, user, newUser;
  return regeneratorRuntime.async(function signUp$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          firstName = body.firstName, midName = body.midName, lastName = body.lastName, userEmail = body.userEmail, userPassword = body.userPassword, userPhone = body.userPhone, userAge = body.userAge;
          _context.next = 3;
          return regeneratorRuntime.awrap(_index.User.findOne({
            email: userEmail
          }).select("email"));

        case 3:
          isExist = _context.sent;

          if (!isExist) {
            _context.next = 6;
            break;
          }

          throw new Error("email already exist before", {
            cause: {
              status: 409
            }
          });

        case 6:
          _context.t0 = firstName;
          _context.t1 = midName;
          _context.t2 = lastName;
          _context.t3 = userEmail;
          _context.next = 12;
          return regeneratorRuntime.awrap(_index2.hashMethods.hashingPass(userPassword));

        case 12:
          _context.t4 = _context.sent;
          _context.t5 = userAge;
          user = {
            firstName: _context.t0,
            midName: _context.t1,
            lastName: _context.t2,
            email: _context.t3,
            password: _context.t4,
            age: _context.t5
          };

          if (userPhone) {
            user.phone = _index2.encryptMethods.encrypt(userPhone);
          }

          console.log(user.phone);
          _context.next = 19;
          return regeneratorRuntime.awrap(_index.User.create(user));

        case 19:
          newUser = _context.sent;
          return _context.abrupt("return", newUser);

        case 21:
        case "end":
          return _context.stop();
      }
    }
  });
}

function login(body) {
  var userEmail, userPassword, user, verify, payload, token;
  return regeneratorRuntime.async(function login$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          userEmail = body.userEmail, userPassword = body.userPassword;
          _context2.next = 3;
          return regeneratorRuntime.awrap(_index.User.findOne({
            email: userEmail
          }).select("email password"));

        case 3:
          user = _context2.sent;

          if (user) {
            _context2.next = 6;
            break;
          }

          throw new Error("email not exist", {
            cause: {
              status: 404
            }
          });

        case 6:
          _context2.next = 8;
          return regeneratorRuntime.awrap(_index2.hashMethods.verifyPass(user.password, userPassword));

        case 8:
          verify = _context2.sent;

          if (verify) {
            _context2.next = 11;
            break;
          }

          throw new Error("Invalid Password", {
            cause: {
              status: 409
            }
          });

        case 11:
          payload = {
            id: user._id
          };
          token = _index2.jwtMethods.createToken(payload);
          return _context2.abrupt("return", {
            user: user,
            token: token
          });

        case 14:
        case "end":
          return _context2.stop();
      }
    }
  });
}

function updateUserInfo(_id, body) {
  var firstName, midName, lastName, userEmail, userPhone, userAge, isExist, result;
  return regeneratorRuntime.async(function updateUserInfo$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          console.log(body);
          firstName = body.firstName, midName = body.midName, lastName = body.lastName, userEmail = body.userEmail, userPhone = body.userPhone, userAge = body.userAge;

          if (!userEmail) {
            _context3.next = 8;
            break;
          }

          _context3.next = 5;
          return regeneratorRuntime.awrap(_index.User.findOne({
            email: userEmail
          }));

        case 5:
          isExist = _context3.sent;

          if (!isExist) {
            _context3.next = 8;
            break;
          }

          throw new Error("Email already Exist ", {
            cause: {
              status: 409
            }
          });

        case 8:
          _context3.next = 10;
          return regeneratorRuntime.awrap(_index.User.findByIdAndUpdate(_id, {
            firstName: firstName,
            midName: midName,
            lastName: lastName,
            email: userEmail,
            phone: _index2.encryptMethods.encrypt(userPhone),
            age: userAge
          }, {
            runValidators: true,
            "new": true
          }));

        case 10:
          result = _context3.sent;

          if (result) {
            _context3.next = 13;
            break;
          }

          throw new Error("Can not find user", {
            cause: {
              status: 404
            }
          });

        case 13:
          return _context3.abrupt("return", result);

        case 14:
        case "end":
          return _context3.stop();
      }
    }
  });
}

;

function deleteAccount(_id) {
  var isExist;
  return regeneratorRuntime.async(function deleteAccount$(_context4) {
    while (1) {
      switch (_context4.prev = _context4.next) {
        case 0:
          _context4.next = 2;
          return regeneratorRuntime.awrap(_index.User.findOneAndDelete(_id));

        case 2:
          isExist = _context4.sent;

          if (isExist) {
            _context4.next = 5;
            break;
          }

          throw new Error("Can not find user", {
            cause: {
              status: 404
            }
          });

        case 5:
          return _context4.abrupt("return", isExist);

        case 6:
        case "end":
          return _context4.stop();
      }
    }
  });
}

function getUserInfo(_id) {
  var findUser;
  return regeneratorRuntime.async(function getUserInfo$(_context5) {
    while (1) {
      switch (_context5.prev = _context5.next) {
        case 0:
          _context5.next = 2;
          return regeneratorRuntime.awrap(_index.User.findById(_id));

        case 2:
          findUser = _context5.sent;

          if (findUser) {
            _context5.next = 5;
            break;
          }

          throw new Error("Can not find user", {
            cause: {
              status: 404
            }
          });

        case 5:
          if (findUser.phone) {
            findUser.phone = _index2.encryptMethods.decrypt(findUser.phone);
          }

          return _context5.abrupt("return", findUser);

        case 7:
        case "end":
          return _context5.stop();
      }
    }
  });
}

function manyUsers(body) {
  var users, newUser;
  return regeneratorRuntime.async(function manyUsers$(_context6) {
    while (1) {
      switch (_context6.prev = _context6.next) {
        case 0:
          users = body.map(function (user) {
            return {
              firstName: user.firstName,
              midName: user.midName,
              lastName: user.lastName,
              email: user.userEmail,
              password: user.userPassword,
              phone: user.userPhone,
              age: user.userAge
            };
          });
          _context6.next = 3;
          return regeneratorRuntime.awrap(_index.User.insertMany(users));

        case 3:
          newUser = _context6.sent;
          return _context6.abrupt("return", newUser);

        case 5:
        case "end":
          return _context6.stop();
      }
    }
  });
}