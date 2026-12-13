(function() {
  'use strict';
  angular.module('app.multicard').factory('CardRepositoryFactory', ['$q', function($q) {
    var factory = {};
    factory.fetchCards = function(cardIds) {
      var deferred = $q.defer();
      var allCards = [
        { cardId: 'card001', userId: 'user123', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardHolderName: 'John Doe', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, currentMonthSpend: 8500, status: 'Active', expiryDate: '12/25', issuer: 'HDFC Bank' },
        { cardId: 'card002', userId: 'user123', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardHolderName: 'John Doe', creditLimit: 30000, availableCredit: 25000, outstandingAmount: 5000, currentMonthSpend: 3200, status: 'Active', expiryDate: '06/26', issuer: 'ICICI Bank' },
        { cardId: 'card003', userId: 'user123', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardHolderName: 'John Doe', creditLimit: 70000, availableCredit: 50000, outstandingAmount: 20000, currentMonthSpend: 12000, status: 'Active', expiryDate: '09/24', issuer: 'American Express' },
        { cardId: 'card004', userId: 'user123', cardNumber: '**** **** **** 3456', cardType: 'Visa', cardHolderName: 'John Doe', creditLimit: 40000, availableCredit: 30000, outstandingAmount: 10000, currentMonthSpend: 5500, status: 'Active', expiryDate: '03/27', issuer: 'SBI' }
      ];
      var filteredCards = allCards.filter(function(card) {
        return cardIds.indexOf(card.cardId) !== -1;
      });
      setTimeout(function() {
        deferred.resolve(filteredCards);
      }, 400);
      return deferred.promise;
    };
    return factory;
  }]);
})();