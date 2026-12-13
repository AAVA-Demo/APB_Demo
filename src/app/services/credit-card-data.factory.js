(function() {
  'use strict';
  angular.module('creditCard.services')
    .factory('CreditCardDataFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      const mockCards = [
        { cardId: 'C001', cardNumber: '**** 1234', cardType: 'Visa', creditLimit: 50000, outstandingBalance: 12000, availableBalance: 38000, monthlySpend: 8500, lastTransactionDate: new Date('2024-01-10') },
        { cardId: 'C002', cardNumber: '**** 5678', cardType: 'MasterCard', creditLimit: 75000, outstandingBalance: 25000, availableBalance: 50000, monthlySpend: 15000, lastTransactionDate: new Date('2024-01-12') },
        { cardId: 'C003', cardNumber: '**** 9012', cardType: 'Amex', creditLimit: 100000, outstandingBalance: 30000, availableBalance: 70000, monthlySpend: 22000, lastTransactionDate: new Date('2024-01-15') }
      ];
      return {
        fetchAllCards: function() {
          const deferred = $q.defer();
          setTimeout(() => {
            deferred.resolve(angular.copy(mockCards));
          }, 300);
          return deferred.promise;
        },
        fetchCardById: function(cardId) {
          const deferred = $q.defer();
          setTimeout(() => {
            const card = mockCards.find(c => c.cardId === cardId);
            if (card) {
              deferred.resolve(angular.copy(card));
            } else {
              deferred.reject('Card not found');
            }
          }, 200);
          return deferred.promise;
        }
      };
    }]);
})();