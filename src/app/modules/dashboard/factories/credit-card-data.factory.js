(function() {
  'use strict';
  angular.module('dashboard.module')
    .factory('CreditCardDataFactory', ['$http', '$q', 'API_BASE_URL', function($http, $q, API_BASE_URL) {
      var factory = {};
      factory.getCardBalances = function() {
        return $http.get(API_BASE_URL + '/api/cards/balances')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching card balances:', error);
            return $q.reject(error);
          });
      };
      return factory;
    }]);
})();