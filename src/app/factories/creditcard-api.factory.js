(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardAPIFactory', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const factory = {};
      factory.fetchCards = function() {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.creditcards)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching credit cards:', error);
            return $q.reject(error);
          });
      };
      return factory;
    }]);
})();