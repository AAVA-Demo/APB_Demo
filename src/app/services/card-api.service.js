(function() {
  'use strict';
  angular.module('creditCardApp').service('CardApiService', ['$http', '$q', 'AuthFactory', function($http, $q, AuthFactory) {
    var self = this;
    self.fetchCards = function() {
      var deferred = $q.defer();
      var mockCards = [
        {cardId: 'C001', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', bankName: 'Chase Bank', cardType: 'Visa', totalLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, status: 'Active', expiryDate: '12/25', monthlySpend: 4500, lastUpdated: new Date()},
        {cardId: 'C002', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', bankName: 'Citi Bank', cardType: 'MasterCard', totalLimit: 60000, availableCredit: 42000, outstandingAmount: 18000, status: 'Active', expiryDate: '06/26', monthlySpend: 5200, lastUpdated: new Date()},
        {cardId: 'C003', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', bankName: 'Amex', cardType: 'Amex', totalLimit: 40000, availableCredit: 21500, outstandingAmount: 18500, status: 'Active', expiryDate: '03/24', monthlySpend: 2750.75, lastUpdated: new Date()}
      ];
      setTimeout(function() {
        deferred.resolve(mockCards);
      }, 400);
      return deferred.promise;
    };
    self.fetchCardSpend = function(cardId) {
      var deferred = $q.defer();
      var mockSpend = {
        cardId: cardId,
        monthlySpends: [
          {month: '2024-07', amount: 3200},
          {month: '2024-08', amount: 4100},
          {month: '2024-09', amount: 3800},
          {month: '2024-10', amount: 4500},
          {month: '2024-11', amount: 5200},
          {month: '2024-12', amount: 4800}
        ],
        categoryBreakdown: {'Food & Dining': 1800, 'Fuel': 600, 'Shopping': 1500, 'Travel': 400, 'Entertainment': 500}
      };
      setTimeout(function() {
        deferred.resolve(mockSpend);
      }, 300);
      return deferred.promise;
    };
  }]);
})();