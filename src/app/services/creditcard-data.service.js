(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var service = {
        getAllCards: getAllCards
      };
      return service;

      function getAllCards() {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching credit cards:', error);
            return $q.reject(error);
          });
      }
    }]);
})();