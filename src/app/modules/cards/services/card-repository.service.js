(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardRepositoryService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var service = {
        getCards: getCards
      };
      return service;

      function getCards() {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching cards from repository:', error);
            return $q.reject(error);
          });
      }
    }]);
})();