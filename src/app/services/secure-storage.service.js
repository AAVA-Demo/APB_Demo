(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('SecureStorageService', ['$window', function($window) {
      var CACHE_EXPIRY_MS = 300000;
      var ENCRYPTION_KEY = 'cc_secure_key_2024';
      this.cacheCards = function(userId, cards) {
        var data = {
          cards: cards,
          timestamp: Date.now()
        };
        var encrypted = CryptoJS.AES.encrypt(JSON.stringify(data), ENCRYPTION_KEY).toString();
        $window.localStorage.setItem('cc_cards_' + userId, encrypted);
      };
      this.getCachedCards = function(userId) {
        var encrypted = $window.localStorage.getItem('cc_cards_' + userId);
        if (!encrypted) return null;
        try {
          var decrypted = CryptoJS.AES.decrypt(encrypted, ENCRYPTION_KEY).toString(CryptoJS.enc.Utf8);
          var data = JSON.parse(decrypted);
          if (Date.now() - data.timestamp > CACHE_EXPIRY_MS) {
            return null;
          }
          return data.cards;
        } catch (e) {
          return null;
        }
      };
      this.clearCache = function(userId) {
        $window.localStorage.removeItem('cc_cards_' + userId);
      };
    }]);
})();