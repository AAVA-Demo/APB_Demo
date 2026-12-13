(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardApiService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api/creditcards';
      return {
        getKpis: function() {
          const deferred = $q.defer();
          $http.get(API_BASE + '/kpis')
            .then(function(response) {
              deferred.resolve(response.data);
            })
            .catch(function(error) {
              deferred.reject(error);
            });
          return deferred.promise;
        },
        getAllCards: function() {
          const deferred = $q.defer();
          $http.get(API_BASE)
            .then(function(response) {
              deferred.resolve(response.data);
            })
            .catch(function(error) {
              deferred.reject(error);
            });
          return deferred.promise;
        }
      };
    }]);
})();