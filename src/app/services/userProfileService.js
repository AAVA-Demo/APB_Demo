(function() {
  'use strict';
  angular.module('creditCardApp').factory('UserProfileService', ['$http', '$q', function($http, $q) {
    const service = {
      getUserCards: getUserCards
    };
    function getUserCards() {
      const deferred = $q.defer();
      setTimeout(() => {
        deferred.resolve({
          userId: 'U001',
          cards: ['C001', 'C002', 'C003', 'C004', 'C005'],
          preferences: {
            defaultCard: 'C001',
            sortOrder: 'name'
          }
        });
      }, 300);
      return deferred.promise;
    }
    return service;
  }]);
})();