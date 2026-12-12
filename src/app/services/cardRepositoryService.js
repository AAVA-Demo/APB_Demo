(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('cardRepositoryService', ['$http', '$q', function($http, $q) {
      var baseUrl = '/api';
      return {
        getAllCards: function() {
          return $http.get(baseUrl + '/cards')
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching cards:', error);
              return [];
            });
        },
        getCardSpending: function(cardId) {
          return $http.get(baseUrl + '/cards/' + cardId + '/analytics')
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching card spending:', error);
              return {};
            });
        }
      };
    }]);
})();