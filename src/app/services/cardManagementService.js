(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardManagementService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api/creditcards';
      let cachedCards = null;
      return {
        getAllCards: function() {
          const deferred = $q.defer();
          if (cachedCards) {
            deferred.resolve(cachedCards);
            return deferred.promise;
          }
          $http.get(API_BASE)
            .then(function(response) {
              cachedCards = response.data;
              deferred.resolve(cachedCards);
            })
            .catch(function(error) {
              deferred.reject(error);
            });
          return deferred.promise;
        },
        getCardSpend: function(cardId) {
          const deferred = $q.defer();
          $http.get('/api/transactions/card/' + cardId)
            .then(function(response) {
              deferred.resolve(response.data);
            })
            .catch(function(error) {
              deferred.reject(error);
            });
          return deferred.promise;
        },
        clearCache: function() {
          cachedCards = null;
        }
      };
    }]);
})();