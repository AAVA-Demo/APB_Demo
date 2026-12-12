(function() {
  'use strict';
  angular.module('cardManagementModule')
    .factory('cardService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api/cards';
      return {
        getAllCards: function() {
          return $http.get(API_BASE)
            .then(function(response) {
              return response.data || [];
            })
            .catch(function(error) {
              console.error('Error fetching cards:', error);
              return $q.reject(error);
            });
        },
        getCardById: function(cardId) {
          return $http.get(API_BASE + '/' + cardId)
            .then(function(response) { return response.data; })
            .catch(function(error) { return $q.reject(error); });
        },
        updateCard: function(cardId, cardData) {
          return $http.put(API_BASE + '/' + cardId, cardData)
            .then(function(response) { return response.data; })
            .catch(function(error) { return $q.reject(error); });
        }
      };
    }]);
})();