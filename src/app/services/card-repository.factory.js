(function() {
  'use strict';
  angular.module('creditCardApp').factory('CardRepositoryFactory', ['$http', '$q', function($http, $q) {
    var mockCards = [
      { cardId: 'c1', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', bankName: 'Chase Bank', creditLimit: 10000, currentBalance: 2500, availableCredit: 7500, outstandingAmount: 2500, status: 'Active', expiryDate: '12/25', lastUsedDate: new Date('2024-01-15'), monthlySpend: 1200 },
      { cardId: 'c2', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'MasterCard', bankName: 'Bank of America', creditLimit: 15000, currentBalance: 4500, availableCredit: 10500, outstandingAmount: 4500, status: 'Active', expiryDate: '06/26', lastUsedDate: new Date('2024-01-18'), monthlySpend: 1800 },
      { cardId: 'c3', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', bankName: 'American Express', creditLimit: 20000, currentBalance: 5000, availableCredit: 15000, outstandingAmount: 5000, status: 'Active', expiryDate: '09/27', lastUsedDate: new Date('2024-01-20'), monthlySpend: 2500 }
    ];
    return {
      fetchCards: function(userId) {
        return $q.resolve(angular.copy(mockCards));
      }
    };
  }]);
})();