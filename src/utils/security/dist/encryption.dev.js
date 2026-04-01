"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.decrypt = exports.encrypt = void 0;

var _nodeCrypto = _interopRequireDefault(require("node:crypto"));

var _envConfig = require("../../config/env.config.js");

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var key = _envConfig.encryption.ENC_KEY;
key = Buffer.from(key, 'hex');

var encrypt = function encrypt(plainText) {
  var ivLength = _nodeCrypto["default"].randomBytes(Number(_envConfig.encryption.IV_LENGTH));

  var cipher = _nodeCrypto["default"].createCipheriv("aes-256-cbc", key, ivLength);

  var encrypted = cipher.update(plainText, 'utf-8', 'hex');
  encrypted += cipher["final"]('hex');
  return "".concat(ivLength.toString('hex'), ":").concat(encrypted.toString('hex'));
};

exports.encrypt = encrypt;

var decrypt = function decrypt(text) {
  var _text$split = text.split(":"),
      ivBuffer = _text$split.ivBuffer,
      encryptedText = _text$split.encryptedText;

  var iv = Buffer.from(ivBuffer, 'hex');

  var decipher = _nodeCrypto["default"].createDecipheriv("aes-256-cbc", key, iv);

  var decrypted = decipher.update(encryptedText, "hex", 'utf-8');
  decrypted += decipher["final"]('utf-8');
  return decrypted;
};

exports.decrypt = decrypt;