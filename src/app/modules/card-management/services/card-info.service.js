(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .service('CardInfoService', ['$http', '$q', '$cacheFactory', 'API_CONFIG', function($http, $q, $cacheFactory, API_CONFIG) {
      const cache = $cacheFactory('cardCache');
      this.fetchCards = function(userId) {
        const deferred = $q.defer();
        const mockCards = [
          {
            cardId: 'card001',
            cardNumber: '**** **** **** 1234',
            cardholderName: 'John Doe',
            cardType: 'Visa',
            issuerName: 'HDFC Bank',
            creditLimit: 50000,
            currentBalance: 15000,
            availableCredit: 35000,
            expiryDate: '12/25',
            status: 'Active'
          },
          {
            cardId: 'card002',
            cardNumber: '**** **** **** 5678',
            cardholderName: 'John Doe',
            cardType: 'MasterCard',
            issuerName: 'ICICI Bank',
            creditLimit: 100000,
            currentBalance: 45000,
            availableCredit: 55000,
            expiryDate: '06/26',
            status: 'Active'
          },
          {
            cardId: 'card003',
            cardNumber: '**** **** **** 9012',
            cardholderName: 'John Doe',
            cardType: 'Amex',
            issuerName: 'American Express',
            creditLimit: 200000,
            currentBalance: 80000,
            availableCredit: 120000,
            expiryDate: '03/27',
            status: 'Active'
          }
        ];
        setTimeout(function() {
          cache.put('cards_' + userId, mockCards);
          deferred.resolve(mockCards);
        }, 300);
        return deferred.promise;
      };
      this.fetchCardDetails = function(cardId) {
        const deferred = $q.defer();
        const mockDetails = {
          cardId: cardId,
          cardNumber: '**** **** **** ' + cardId.slice(-4),
          cardholderName: 'John Doe',
          cardType: 'Visa',
          issuerName: 'HDFC Bank',
          creditLimit: 50000,
          currentBalance: 15000,
          availableCredit: 35000,
          expiryDate: '12/25',
          status: 'Active'
        };
        setTimeout(function() {
          deferred.resolve(mockDetails);
        }, 200);
        return deferred.promise;
      };
      this.fetchCardSpend = function(cardId) {
        const deferred = $q.defer();
        const mockSpend = {
          cardId: cardId,
          monthlySpend: 15000,
          categoryBreakdown: [
            { category: 'Food & Dining', amount: 5000 },
            { category: 'Fuel', amount: 3000 },
            { category: 'Shopping', amount: 4000 },
            { category: 'Entertainment', amount: 2000 },
            { category: 'Utilities', amount: 1000 }
          ],
          lastTransactionDate: new Date(),
          transactionCount: 28
        };
        setTimeout(function() {
          deferred.resolve(mockSpend);
        }, 200);
        return deferred.promise;
      };
    }]);
})();