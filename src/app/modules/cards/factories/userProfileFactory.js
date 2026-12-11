(function() {
  'use strict';
  angular.module('cards.module')
    .factory('userProfileFactory', ['$q', '$localStorage', function($q, $localStorage) {
      return {
        getUserCards: (userId) => {
          return $q((resolve) => {
            setTimeout(() => {
              resolve(['card-001', 'card-002', 'card-003']);
            }, 100);
          });
        }
      };
    }]);
})();