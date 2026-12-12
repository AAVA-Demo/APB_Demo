(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardApiFactory', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api';
      const mockCards = [
        {
          cardId: 'card-001',
          cardNumber: '**** **** **** 1234',
          cardType: 'Visa',
          cardHolderName: 'John Doe',
          creditLimit: 50000,
          currentBalance: 12500,
          availableBalance: 37500,
          expiryDate: '12/25',
          isActive: true
        },
        {
          cardId: 'card-002',
          cardNumber: '**** **** **** 5678',
          cardType: 'MasterCard',
          cardHolderName: 'John Doe',
          creditLimit: 75000,
          currentBalance: 23000,
          availableBalance: 52000,
          expiryDate: '06/26',
          isActive: true
        },
        {
          cardId: 'card-003',
          cardNumber: '**** **** **** 9012',
          cardType: 'American Express',
          cardHolderName: 'John Doe',
          creditLimit: 100000,
          currentBalance: 45000,
          availableBalance: 55000,
          expiryDate: '03/27',
          isActive: true
        }
      ];
      return {
        getCards: function() {
          const deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(angular.copy(mockCards));
          }, 300);
          return deferred.promise;
        },
        getCardById: function(cardId) {
          const deferred = $q.defer();
          setTimeout(function() {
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