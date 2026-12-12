(function() {
  'use strict';
  angular.module('app.cardManagement').factory('CardRepositoryFactory', ['$http', '$q', function($http, $q) {
    var factory = {};
    factory.fetchCardsBatch = function(cardIds) {
      var deferred = $q.defer();
      var mockCards = [
        {cardId: 'card1', cardNumber: '4111111111111234', cardType: 'Visa', cardHolderName: 'John Doe', expiryDate: '12/25', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, outstandingAmount: 15000, issuerBank: 'HDFC Bank'},
        {cardId: 'card2', cardNumber: '5500000000000004', cardType: 'Mastercard', cardHolderName: 'John Doe', expiryDate: '06/26', creditLimit: 30000, currentBalance: 8000, availableCredit: 22000, outstandingAmount: 8000, issuerBank: 'ICICI Bank'},
        {cardId: 'card3', cardNumber: '340000000000009', cardType: 'Amex', cardHolderName: 'John Doe', expiryDate: '09/27', creditLimit: 75000, currentBalance: 25000, availableCredit: 50000, outstandingAmount: 25000, issuerBank: 'American Express'}
      ];
      setTimeout(function() {
        var filteredCards = mockCards.filter(function(card) {
          return cardIds.indexOf(card.cardId) !== -1;
        });
        deferred.resolve(filteredCards);
      }, 300);
      return deferred.promise;
    };
    return factory;
  }]);
})();