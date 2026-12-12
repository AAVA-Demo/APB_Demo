(function() {
  'use strict';
  angular.module('creditCardApp').service('creditCardService', ['$http', '$q', function($http, $q) {
    var API_BASE = '/api/cards';
    this.fetchCardData = function() {
      return $http.get(API_BASE).then(function(response) {
        return response.data;
      }).catch(function(error) {
        console.error('Error fetching card data:', error);
        return $q.reject(error);
      });
    };
    this.fetchAllCards = function() {
      return $http.get(API_BASE).then(function(response) {
        return response.data.map(function(card) {
          return {
            cardId: card.cardId,
            cardNumber: card.cardNumber,
            cardType: card.cardType,
            balance: card.balance,
            creditLimit: card.creditLimit,
            availableCredit: card.creditLimit - card.balance,
            cardHolderName: card.cardHolderName,
            expiryDate: card.expiryDate,
            isSelected: false,
            outstandingAmount: card.outstandingAmount || card.balance
          };
        });
      }).catch(function(error) {
        console.error('Error fetching all cards:', error);
        return $q.reject(error);
      });
    };
  }]);
})();