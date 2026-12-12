(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('encryptionService', [function() {
      var self = this;
      var SECRET_KEY = 'credit-card-secret-key';
      self.encrypt = function(data) {
        try {
          return CryptoJS.AES.encrypt(JSON.stringify(data), SECRET_KEY).toString();
        } catch (e) {
          return data;
        }
      };
      self.decrypt = function(ciphertext) {
        try {
          var bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY);
          return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
        } catch (e) {
          return ciphertext;
        }
      };
      self.maskCardNumber = function(cardNumber) {
        if (!cardNumber || cardNumber.length < 4) return '****';
        return '**** **** **** ' + cardNumber.slice(-4);
      };
    }]);
})();