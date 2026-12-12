(function() {
  'use strict';
  angular.module('cardManagement')
    .service('CardStorageService', ['$window', function($window) {
      var STORAGE_KEY = 'creditCards';
      var TTL_KEY = 'creditCardsTTL';
      var TTL_DURATION = 3600000;
      this.saveCards = function(cards) {
        try {
          $window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
          $window.localStorage.setItem(TTL_KEY, Date.now() + TTL_DURATION);
        } catch (e) {
          console.error('Failed to save cards to localStorage:', e);
        }
      };
      this.getCards = function() {
        try {
          var ttl = $window.localStorage.getItem(TTL_KEY);
          if (ttl && Date.now() > parseInt(ttl)) {
            this.clearCards();
            return null;
          }
          var stored = $window.localStorage.getItem(STORAGE_KEY);
          return stored ? JSON.parse(stored) : null;
        } catch (e) {
          console.error('Failed to retrieve cards from localStorage:', e);
          return null;
        }
      };
      this.clearCards = function() {
        try {
          $window.localStorage.removeItem(STORAGE_KEY);
          $window.localStorage.removeItem(TTL_KEY);
        } catch (e) {
          console.error('Failed to clear cards from localStorage:', e);
        }
      };
    }]);
})();