(function() {
  'use strict';
  angular.module('creditCardApp').factory('cardRepositoryService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
    const service = {
      getUserCards: getUserCards
    };
    return service;

    function getUserCards() {
      const deferred = $q.defer();
      $http.get(API_ENDPOINTS.cards)
        .then(response => {
          const cards = response.data || [];
          deferred.resolve(cards.slice(0, 20));
        })
        .catch(error => {
          console.error('Error fetching user cards:', error);
          deferred.reject(error);
        });
      return deferred.promise;
    }
  }]);
})();