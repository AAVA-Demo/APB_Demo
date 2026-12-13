(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', CreditCardDataFactory]);
  function CreditCardDataFactory($http, $q) {
    const mockData = [
      {
        cardId: 'CC001',
        cardNumber: '**** **** **** 1234',
        cardHolderName: 'John Doe',
        cardType: 'Visa',
        issuer: 'Chase',
        totalLimit: 10000,
        availableCredit: 7500,
        outstandingAmount: 2500,
        outstandingBalance: 2500,
        monthlySpend: 1200,
        expiryDate: '12/2025'
      },
      {
        cardId: 'CC002',
        cardNumber: '**** **** **** 5678',
        cardHolderName: 'John Doe',
        cardType: 'Mastercard',
        issuer: 'Citi',
        totalLimit: 8000,
        availableCredit: 6000,
        outstandingAmount: 2000,
        outstandingBalance: 2000,
        monthlySpend: 800,
        expiryDate: '06/2026'
      },
      {
        cardId: 'CC003',
        cardNumber: '**** **** **** 9012',
        cardHolderName: 'John Doe',
        cardType: 'Amex',
        issuer: 'American Express',
        totalLimit: 5000,
        availableCredit: 3500,
        outstandingAmount: 1500,
        outstandingBalance: 1500,
        monthlySpend: 600,
        expiryDate: '09/2024'
      }
    ];
    return {
      fetchAllCards: function() {
        const deferred = $q.defer();
        setTimeout(() => {
          deferred.resolve(angular.copy(mockData));
        }, 300);
        return deferred.promise;
      },
      query: function() {
        const deferred = $q.defer();
        setTimeout(() => {
          deferred.resolve(angular.copy(mockData));
        }, 300);
        return deferred.promise;
      },
      getCardById: function(cardId) {
        const deferred = $q.defer();
        setTimeout(() => {
          const card = mockData.find(c => c.cardId === cardId);
          if (card) {
            deferred.resolve(angular.copy(card));
          } else {
            deferred.reject('Card not found');
          }
        }, 200);
        return deferred.promise;
      }
    };
  }
})();