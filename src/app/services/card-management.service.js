(function() {
  'use strict';
  angular.module('creditCardApp').service('CardManagementService', ['$http', '$q', 'CardDetail', function($http, $q, CardDetail) {
    var service = this;
    var mockCards = {
      'C001': {cardId: 'C001', cardNumber: '**** **** **** 1234', cardType: 'Visa Platinum', bankName: 'HDFC Bank', creditLimit: 200000, availableCredit: 154769.50, outstandingBalance: 45230.50, monthlySpend: 15230.50, utilizationRate: 22.62, spendBreakdown: {'Food & Dining': 5000, 'Fuel': 3000, 'Shopping': 4230.50, 'Travel': 2000, 'Entertainment': 1000}},
      'C002': {cardId: 'C002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard Gold', bankName: 'ICICI Bank', creditLimit: 150000, availableCredit: 100000, outstandingBalance: 50000, monthlySpend: 18000, utilizationRate: 33.33, spendBreakdown: {'Food & Dining': 6000, 'Fuel': 4000, 'Shopping': 5000, 'Travel': 2500, 'Utilities': 500}},
      'C003': {cardId: 'C003', cardNumber: '**** **** **** 9012', cardType: 'Visa Signature', bankName: 'SBI', creditLimit: 150000, availableCredit: 100000, outstandingBalance: 50000, monthlySpend: 12000, utilizationRate: 33.33, spendBreakdown: {'Food & Dining': 4000, 'Shopping': 3000, 'Entertainment': 2000, 'Healthcare': 2000, 'Education': 1000}}
    };
    service.getCardDetails = function(cardId) {
      var deferred = $q.defer();
      setTimeout(function() {
        try {
          if (mockCards[cardId]) {
            deferred.resolve(new CardDetail(mockCards[cardId]));
          } else {
            deferred.reject('Card not found');
          }
        } catch (error) {
          deferred.reject(error);
        }
      }, 200);
      return deferred.promise;
    };
  }]);
})();