(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .service('CreditCardDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      this.fetchAllCards = function(userId, token) {
        const deferred = $q.defer();
        const mockCards = [
          {
            cardId: 'card001',
            cardNumber: '**** **** **** 1234',
            cardType: 'Visa',
            creditLimit: 50000,
            currentBalance: 15000,
            availableCredit: 35000,
            outstandingAmount: 15000,
            issuerName: 'HDFC Bank'
          },
          {
            cardId: 'card002',
            cardNumber: '**** **** **** 5678',
            cardType: 'MasterCard',
            creditLimit: 100000,
            currentBalance: 45000,
            availableCredit: 55000,
            outstandingAmount: 45000,
            issuerName: 'ICICI Bank'
          },
          {
            cardId: 'card003',
            cardNumber: '**** **** **** 9012',
            cardType: 'Amex',
            creditLimit: 200000,
            currentBalance: 80000,
            availableCredit: 120000,
            outstandingAmount: 80000,
            issuerName: 'American Express'
          }
        ];
        setTimeout(function() {
          deferred.resolve(mockCards);
        }, 500);
        return deferred.promise;
      };
    }]);
})();