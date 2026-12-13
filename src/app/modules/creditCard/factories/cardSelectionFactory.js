(function() {
  'use strict';
  angular.module('creditCardModule')
    .factory('CardSelectionFactory', ['$window', function($window) {
      const STORAGE_KEY = 'selectedCards';

      return {
        getSelectedCards: function() {
          const data = $window.localStorage.getItem(STORAGE_KEY);
          if (data) {
            try {
              return JSON.parse(data);
            } catch (e) {
              return [];
            }
          }
          return [];
        },
        setSelectedCards: function(cards) {
          $window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
        },
        clearSelectedCards: function() {
          $window.localStorage.removeItem(STORAGE_KEY);
        }
      };
    }]);
})();