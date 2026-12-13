(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .factory('CardApiFactory', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api';
      return {
        fetchCards: function() {
          return $http.get(API_BASE + '/cards')
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              return $q.reject(error);
            });
        },
        fetchCardById: function(cardId) {
          return $http.get(API_BASE + '/cards/' + cardId)
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              return $q.reject(error);
            });
        },
        fetchCardSpending: function(cardId) {
          return $http.get(API_BASE + '/cards/' + cardId + '/spending')
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              return $q.reject(error);
            });
        }
      };
    }]);
})();