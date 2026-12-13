(function() {
  'use strict';
  angular.module('app.dashboard').factory('CreditCardDataFactory', ['$q', function($q) {
    var factory = {};
    factory.fetchAllCards = function(userId) {
      var deferred = $q.defer();
      var mockCards = [
        { cardId: 'card001', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardHolderName: 'John Doe', creditLimit: 50000, outstandingAmount: 15000, availableCredit: 35000, monthlySpend: 8500, status: 'Active' },
        { cardId: 'card002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardHolderName: 'John Doe', creditLimit: 30000, outstandingAmount: 5000, availableCredit: 25000, monthlySpend: 3200, status: 'Active' },
        { cardId: 'card003', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardHolderName: 'John Doe', creditLimit: 70000, outstandingAmount: 20000, availableCredit: 50000, monthlySpend: 12000, status: 'Active' },
        { cardId: 'card004', cardNumber: '**** **** **** 3456', cardType: 'Visa', cardHolderName: 'John Doe', creditLimit: 40000, outstandingAmount: 10000, availableCredit: 30000, monthlySpend: 5500, status: 'Active' }
      ];
      setTimeout(function() {
        deferred.resolve(mockCards);
      }, 500);
      return deferred.promise;
    };
    return factory;
  }]);
})();