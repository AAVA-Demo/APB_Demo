(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', CreditCardDataFactory]);
  function CreditCardDataFactory($http, $q) {
    const factory = {};
    factory.getAllCardsSummary = function() {
      return $http.get('/api/cards/summary').then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
    factory.getCardData = function(cardId) {
      return $http.get('/api/cards/' + cardId).then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
    factory.getCardsByUserId = function(userId) {
      return $http.get('/api/cards', { params: { userId: userId } }).then(function(response) {
        return response.data;
      });
    };
    return factory;
  }
})();