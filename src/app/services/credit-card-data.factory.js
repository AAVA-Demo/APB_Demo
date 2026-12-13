angular.module('creditCardApp')
  .factory('CreditCardDataFactory', ['$http', '$q', 'API_BASE_URL', function($http, $q, API_BASE_URL) {
    return {
      getAllCards: function() {
        return $http.get(API_BASE_URL + '/api/cards')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching cards:', error);
            return $q.reject(error);
          });
      },
      getCardById: function(cardId) {
        return $http.get(API_BASE_URL + '/api/cards/' + cardId)
          .then(function(response) {
            return response.data;
          });
      }
    };
  }]);