(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('EncryptionService', [function() {
      this.maskCardNumber = function(cardNumber) {
        if (!cardNumber || cardNumber.length < 4) return '****';
        return '**** **** **** ' + cardNumber.slice(-4);
      };
      this.encryptData = function(data) {
        return btoa(JSON.stringify(data));
      };
      this.decryptData = function(encryptedData) {
        try {
          return JSON.parse(atob(encryptedData));
        } catch(e) {
          return null;
        }
      };
    }]);
})();