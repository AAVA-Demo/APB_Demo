(function() {
  'use strict';
  angular.module('creditCardApp').factory('creditCardService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
    const service = {
      getAllCards: getAllCards
    };
    return service;

    function getAllCards() {
      const deferred = $q.defer();
      $http.get(API_ENDPOINTS.cards)
        .then(response => {
          const cards = response.data || [];
          deferred.resolve(cards);
        })
        .catch(error => {
          console.error('Error fetching cards:', error);
          deferred.reject(error);
        });
      return deferred.promise;
    }
  }]);
})();