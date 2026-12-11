(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('creditCardService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api/creditcards';
      this.getAllCards = function() {
        return $http.get(API_BASE).then(function(response) {
          return response.data.map(function(card) {
            card.availableCredit = card.creditLimit - card.currentBalance;
            return card;
          });
        }).catch(function(error) {
          console.error('Failed to fetch credit cards:', error);
          return $q.reject(error);
        });
      };
      this.getCardById = function(cardId) {
        return $http.get(API_BASE + '/' + cardId).then(function(response) {
          const card = response.data;
          card.availableCredit = card.creditLimit - card.currentBalance;
          return card;
        });
      };
    }]);
})();