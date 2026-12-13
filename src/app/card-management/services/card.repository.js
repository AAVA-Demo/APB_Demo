(function() {
  'use strict';
  angular.module('creditCard.management')
    .factory('CardRepository', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var API_BASE = '/api/users';
      
      return {
        fetchCards: function() {
          var userId = AuthService.getUserId();
          return $http.get(API_BASE + '/' + userId + '/cards')
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Card API error:', error);
              return $q.reject(error);
            });
        },
        fetchCardById: function(cardId) {
          var userId = AuthService.getUserId();
          return $http.get(API_BASE + '/' + userId + '/cards/' + cardId)
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Card details API error:', error);
              return $q.reject(error);
            });
        }
      };
    }]);
})();