"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.replace = replace;
exports.updateAllTitles = updateAllTitles;
exports.deleteNote = deleteNote;
exports.paginationNotes = paginationNotes;
exports.getNote = getNote;
exports.noteWithContent = noteWithContent;
exports.noteWithUser = noteWithUser;
exports.aggregate = aggregate;
exports.deleteAllUserNotes = deleteAllUserNotes;
exports.updateNote = exports.singleNote = void 0;

var _mongoose = _interopRequireDefault(require("mongoose"));

var _index = require("../../database/models/index.js");

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var singleNote = function singleNote(userId, body) {
  var title, content, noteResult;
  return regeneratorRuntime.async(function singleNote$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          title = body.title, content = body.content;
          _context.next = 3;
          return regeneratorRuntime.awrap(_index.Note.create({
            title: title,
            content: content,
            user: userId
          }));

        case 3:
          noteResult = _context.sent;
          return _context.abrupt("return", noteResult);

        case 5:
        case "end":
          return _context.stop();
      }
    }
  });
};

exports.singleNote = singleNote;

var updateNote = function updateNote(userId, _id, body) {
  var content, title, note;
  return regeneratorRuntime.async(function updateNote$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          content = body.content, title = body.title;
          _context2.next = 3;
          return regeneratorRuntime.awrap(_index.Note.findByIdAndUpdate(_id, {
            content: content,
            title: title
          }, {
            "new": true
          }));

        case 3:
          note = _context2.sent;

          if (note) {
            _context2.next = 6;
            break;
          }

          throw new Error("Note Not Found", {
            cause: {
              query: 404
            }
          });

        case 6:
          if (!(note.user.toString() !== userId)) {
            _context2.next = 8;
            break;
          }

          throw new Error("You Haven't Permission to do it", {
            cause: {
              status: 409
            }
          });

        case 8:
          return _context2.abrupt("return", note);

        case 9:
        case "end":
          return _context2.stop();
      }
    }
  });
};

exports.updateNote = updateNote;

function replace(userId, _id, body) {
  var content, title, user, result;
  return regeneratorRuntime.async(function replace$(_context3) {
    while (1) {
      switch (_context3.prev = _context3.next) {
        case 0:
          content = body.content, title = body.title, user = body.user;
          _context3.next = 3;
          return regeneratorRuntime.awrap(_index.Note.findOneAndReplace({
            _id: _id
          }, {
            content: content,
            title: title,
            user: user
          }, {}));

        case 3:
          result = _context3.sent;

          if (result) {
            _context3.next = 6;
            break;
          }

          throw new Error("Note Not Found", {
            cause: {
              status: 404
            }
          });

        case 6:
          if (!(result.user.toString() !== userId)) {
            _context3.next = 8;
            break;
          }

          throw new Error("You Haven't Permission to do it", {
            cause: {
              status: 409
            }
          });

        case 8:
          return _context3.abrupt("return", result);

        case 9:
        case "end":
          return _context3.stop();
      }
    }
  });
}

function updateAllTitles(usrId, body) {
  var title, result;
  return regeneratorRuntime.async(function updateAllTitles$(_context4) {
    while (1) {
      switch (_context4.prev = _context4.next) {
        case 0:
          title = body.title;

          if (title) {
            _context4.next = 3;
            break;
          }

          throw new Error("Title is required", {
            cause: {
              status: 400
            }
          });

        case 3:
          _context4.next = 5;
          return regeneratorRuntime.awrap(_index.Note.updateMany({
            user: usrId
          }, {
            title: title
          }, {
            runValidators: true
          }));

        case 5:
          result = _context4.sent;

          if (!(result.matchedCount == 0)) {
            _context4.next = 8;
            break;
          }

          throw new Error("Don't found any user ", {
            cause: {
              status: 404
            }
          });

        case 8:
          return _context4.abrupt("return", result);

        case 9:
        case "end":
          return _context4.stop();
      }
    }
  });
}

;

function deleteNote(noteId, usrId) {
  var _id, note;

  return regeneratorRuntime.async(function deleteNote$(_context5) {
    while (1) {
      switch (_context5.prev = _context5.next) {
        case 0:
          _id = noteId; // if userId !== userId in Db ===> error

          _context5.next = 3;
          return regeneratorRuntime.awrap(_index.Note.findById(_id));

        case 3:
          note = _context5.sent;

          if (note) {
            _context5.next = 6;
            break;
          }

          throw new Error("Note Not Found", {
            cause: {
              status: 404
            }
          });

        case 6:
          if (!(note.user.toString() !== usrId)) {
            _context5.next = 8;
            break;
          }

          throw new Error("You Haven't Permission to do it", {
            cause: {
              status: 409
            }
          });

        case 8:
          _context5.next = 10;
          return regeneratorRuntime.awrap(note.deleteOne());

        case 10:
          return _context5.abrupt("return", _context5.sent);

        case 11:
        case "end":
          return _context5.stop();
      }
    }
  });
}

;

function paginationNotes(page, limit, usrId) {
  var skip, result;
  return regeneratorRuntime.async(function paginationNotes$(_context6) {
    while (1) {
      switch (_context6.prev = _context6.next) {
        case 0:
          if (!(page == undefined || page >= 300 || page < 0 || limit <= 0)) {
            _context6.next = 2;
            break;
          }

          throw new Error("Invalid Input ,Check page Count or limit input", {
            cause: {
              status: 400
            }
          });

        case 2:
          skip = limit * (page - 1);
          _context6.next = 5;
          return regeneratorRuntime.awrap(_index.Note.find({
            user: usrId
          }).skip(skip).limit(limit).sort({
            createdAt: -1
          }));

        case 5:
          result = _context6.sent;

          if (!(result.length == 0)) {
            _context6.next = 8;
            break;
          }

          throw new Error("Don't found any user ", {
            cause: {
              status: 404
            }
          });

        case 8:
          return _context6.abrupt("return", {
            result: result,
            currentPage: page
          });

        case 9:
        case "end":
          return _context6.stop();
      }
    }
  });
}

function getNote(noteId, userId) {
  var note;
  return regeneratorRuntime.async(function getNote$(_context7) {
    while (1) {
      switch (_context7.prev = _context7.next) {
        case 0:
          _context7.next = 2;
          return regeneratorRuntime.awrap(_index.Note.findOne({
            _id: noteId,
            user: userId
          }));

        case 2:
          note = _context7.sent;

          if (note) {
            _context7.next = 5;
            break;
          }

          throw new Error("Note Not Found", {
            cause: {
              status: 404
            }
          });

        case 5:
          if (!(note.user.toString() !== userId)) {
            _context7.next = 7;
            break;
          }

          throw new Error("You Haven't Permission to do it", {
            cause: {
              status: 409
            }
          });

        case 7:
          return _context7.abrupt("return", note);

        case 8:
        case "end":
          return _context7.stop();
      }
    }
  });
}

function noteWithContent(userId, content) {
  var result;
  return regeneratorRuntime.async(function noteWithContent$(_context8) {
    while (1) {
      switch (_context8.prev = _context8.next) {
        case 0:
          if (content) {
            _context8.next = 2;
            break;
          }

          throw new Error("Invalid Input", {
            cause: {
              status: 400
            }
          });

        case 2:
          _context8.next = 4;
          return regeneratorRuntime.awrap(_index.Note.find({
            user: userId,
            content: content
          }));

        case 4:
          result = _context8.sent;

          if (!(result.length == 0)) {
            _context8.next = 7;
            break;
          }

          throw new Error("Not found Note with this content", {
            cause: {
              status: 404
            }
          });

        case 7:
          if (!(result[0].user.toString() !== userId)) {
            _context8.next = 9;
            break;
          }

          throw new Error("You Haven't Permission to do it", {
            cause: {
              status: 409
            }
          });

        case 9:
          return _context8.abrupt("return", result);

        case 10:
        case "end":
          return _context8.stop();
      }
    }
  });
}

function noteWithUser(userId) {
  var result;
  return regeneratorRuntime.async(function noteWithUser$(_context9) {
    while (1) {
      switch (_context9.prev = _context9.next) {
        case 0:
          _context9.next = 2;
          return regeneratorRuntime.awrap(_index.Note.find({
            user: userId
          }, {
            _id: 0,
            title: 1,
            createdAt: 1,
            user: 1
          }).populate({
            path: "user",
            select: "email"
          }));

        case 2:
          result = _context9.sent;

          if (!(result.length == 0)) {
            _context9.next = 5;
            break;
          }

          throw new Error("Not found Note with this user", {
            cause: {
              status: 404
            }
          });

        case 5:
          if (!(result[0].user._id.toString() !== userId)) {
            _context9.next = 7;
            break;
          }

          throw new Error("You Haven't Permission to do it", {
            cause: {
              status: 409
            }
          });

        case 7:
          return _context9.abrupt("return", result);

        case 8:
        case "end":
          return _context9.stop();
      }
    }
  });
}

function aggregate(userId, title) {
  var result;
  return regeneratorRuntime.async(function aggregate$(_context10) {
    while (1) {
      switch (_context10.prev = _context10.next) {
        case 0:
          _context10.next = 2;
          return regeneratorRuntime.awrap(_index.Note.aggregate([{
            $match: {
              title: title,
              user: new _mongoose["default"].Types.ObjectId(userId)
            }
          }, {
            $lookup: {
              from: "users",
              localField: "user",
              foreignField: "_id",
              as: "userInfo"
            }
          }, {
            $unwind: "$userInfo"
          }, {
            $project: {
              title: 1,
              content: 1,
              "userInfo.email": 1,
              "userInfo.firstName": 1
            }
          }]));

        case 2:
          result = _context10.sent;

          if (!(result[0].userInfo._id.toString() !== userId)) {
            _context10.next = 5;
            break;
          }

          throw new Error("You Haven't Permission to do it", {
            cause: {
              status: 409
            }
          });

        case 5:
          if (!(result.length === 0)) {
            _context10.next = 7;
            break;
          }

          return _context10.abrupt("return", res.status(404).json({
            message: "No notes found for this user"
          }));

        case 7:
          return _context10.abrupt("return", result);

        case 8:
        case "end":
          return _context10.stop();
      }
    }
  });
}

function deleteAllUserNotes(userId) {
  var result;
  return regeneratorRuntime.async(function deleteAllUserNotes$(_context11) {
    while (1) {
      switch (_context11.prev = _context11.next) {
        case 0:
          _context11.next = 2;
          return regeneratorRuntime.awrap(_index.Note.deleteMany({
            user: userId
          }));

        case 2:
          result = _context11.sent;

          if (!(result[0].user.toString() !== userId)) {
            _context11.next = 5;
            break;
          }

          throw new Error("You Haven't Permission to do it", {
            cause: {
              status: 409
            }
          });

        case 5:
          if (!(result.deletedCount === 0)) {
            _context11.next = 7;
            break;
          }

          throw new Error("No notes found to delete", {
            cause: {
              status: 404
            }
          });

        case 7:
          return _context11.abrupt("return", result);

        case 8:
        case "end":
          return _context11.stop();
      }
    }
  });
}