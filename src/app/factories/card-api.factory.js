(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardAPIFactory', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const factory = {};
      factory.fetchAllCards = function() {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching cards:', error);
            return $q.reject(error);
          });
      };
      factory.fetchCardDetails = function(cardId) {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '/' + cardId)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching card details:', error);
            return $q.reject(error);
          });
      };
      return factory;
    }]);
})();