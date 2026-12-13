(function() {
  'use strict';
  angular.module('creditCardApp').factory('creditCardFactory', ['$http', '$q', 'authService', function($http, $q, authService) {
    const API_BASE = '/api';
    return {
      fetchUserCards: function(userId) {
        const deferred = $q.defer();
        const mockCards = [
          {
            id: 'card_001',
            userId: userId,
            cardNumber: '4532123456789012',
            cardType: 'Visa',
            creditLimit: 20000,
            currentBalance: 7200,
            availableCredit: 12800,
            outstandingAmount: 7200,
            expiryDate: '12/25',
            cardHolderName: 'John Doe'
          },
          {
            id: 'card_002',
            userId: userId,
            cardNumber: '5425233430109903',
            cardType: 'MasterCard',
            creditLimit: 15000,
            currentBalance: 5250.75,
            availableCredit: 9749.25,
            outstandingAmount: 5250.75,
            expiryDate: '08/26',
            cardHolderName: 'John Doe'
          },
          {
            id: 'card_003',
            userId: userId,
            cardNumber: '378282246310005',
            cardType: 'Amex',
            creditLimit: 15000,
            currentBalance: 5000,
            availableCredit: 10000,
            outstandingAmount: 5000,
            expiryDate: '03/27',
            cardHolderName: 'John Doe'
          }
        ];
        setTimeout(function() {
          deferred.resolve(mockCards);
        }, 400);
        return deferred.promise;
      }
    };
  }]);
})();