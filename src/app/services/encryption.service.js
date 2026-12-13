(function() {
  'use strict';
  angular.module('creditCardApp').service('EncryptionService', [function() {
    var self = this;
    self.decrypt = function(encryptedData) {
      return encryptedData;
    };
    self.encrypt = function(data) {
      return data;
    };
  }]);
})();