(function() {
  'use strict';
  angular.module('app.dashboard').factory('CreditCardDataFactory', ['$http', '$q', function($http, $q) {
    var factory = {};
    factory.fetchAllCards = function() {
      var deferred = $q.defer();
      var mockCards = [
        {cardId: 'card1', cardNumber: '4111111111111234', cardType: 'Visa', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, outstandingAmount: 15000, monthlySpend: 12000},
        {cardId: 'card2', cardNumber: '5500000000000004', cardType: 'Mastercard', creditLimit: 30000, currentBalance: 8000, availableCredit: 22000, outstandingAmount: 8000, monthlySpend: 6500},
        {cardId: 'card3', cardNumber: '340000000000009', cardType: 'Amex', creditLimit: 75000, currentBalance: 25000, availableCredit: 50000, outstandingAmount: 25000, monthlySpend: 18000}
      ];
      setTimeout(function() {
        deferred.resolve(mockCards);
      }, 300);
      return deferred.promise;
    };
    return factory;
  }]);
})();