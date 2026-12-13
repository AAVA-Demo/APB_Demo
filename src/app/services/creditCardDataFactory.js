(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('creditCardDataFactory', ['$http', '$q', function($http, $q) {
      const BASE_URL = '/api/cards';
      return {
        getAllCards: function(userId) {
          return $http.get(`${BASE_URL}?userId=${userId}`)
            .then(response => response.data)
            .catch(error => {
              console.error('Error fetching cards:', error);
              return $q.reject(error);
            });
        },
        getCardDetails: function(cardId) {
          return $http.get(`${BASE_URL}/${cardId}`)
            .then(response => response.data)
            .catch(error => {
              console.error('Error fetching card details:', error);
              return $q.reject(error);
            });
        }
      };
    }]);
})();