(function() {
  'use strict';
  angular.module('app.dashboard')
    .service('CreditCardDataService', ['$http', '$q', 'API_BASE_URL', function($http, $q, API_BASE_URL) {
      var self = this;
      self.fetchAllCards = function(userId) {
        var deferred = $q.defer();
        var mockCards = [
          {
            cardId: 'card-001',
            cardName: 'Platinum Rewards',
            cardNumber: '**** **** **** 1234',
            cardType: 'Visa',
            creditLimit: 15000,
            currentBalance: 3500,
            availableCredit: 11500,
            outstandingAmount: 3500,
            lastUpdated: new Date()
          },
          {
            cardId: 'card-002',
            cardName: 'Gold Cashback',
            cardNumber: '**** **** **** 5678',
            cardType: 'MasterCard',
            creditLimit: 10000,
            currentBalance: 2200,
            availableCredit: 7800,
            outstandingAmount: 2200,
            lastUpdated: new Date()
          },
          {
            cardId: 'card-003',
            cardName: 'Travel Elite',
            cardNumber: '**** **** **** 9012',
            cardType: 'Amex',
            creditLimit: 20000,
            currentBalance: 5800,
            availableCredit: 14200,
            outstandingAmount: 5800,
            lastUpdated: new Date()
          }
        ];
        deferred.resolve(mockCards);
        return deferred.promise;
      };
    }]);
})();