(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var mockCards = [
        {
          cardId: 'card001',
          cardNumber: '**** **** **** 1234',
          cardHolderName: 'John Doe',
          cardType: 'Visa',
          issuerName: 'Chase Bank',
          creditLimit: 10000,
          availableCredit: 7500,
          outstandingBalance: 2500,
          monthlySpend: 1200,
          utilizationPercent: 25,
          expiryDate: '12/25',
          status: 'Active',
          lastSyncTime: new Date()
        },
        {
          cardId: 'card002',
          cardNumber: '**** **** **** 5678',
          cardHolderName: 'John Doe',
          cardType: 'MasterCard',
          issuerName: 'Citibank',
          creditLimit: 15000,
          availableCredit: 12000,
          outstandingBalance: 3000,
          monthlySpend: 1800,
          utilizationPercent: 20,
          expiryDate: '06/26',
          status: 'Active',
          lastSyncTime: new Date()
        },
        {
          cardId: 'card003',
          cardNumber: '**** **** **** 9012',
          cardHolderName: 'John Doe',
          cardType: 'Amex',
          issuerName: 'American Express',
          creditLimit: 20000,
          availableCredit: 15000,
          outstandingBalance: 5000,
          monthlySpend: 2500,
          utilizationPercent: 25,
          expiryDate: '03/27',
          status: 'Active',
          lastSyncTime: new Date()
        }
      ];
      return {
        getAllCards: function(userId) {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(angular.copy(mockCards));
          }, 300);
          return deferred.promise;
        },
        getCardDetails: function(cardId) {
          var deferred = $q.defer();
          setTimeout(function() {
            var card = mockCards.find(function(c) { return c.cardId === cardId; });
            deferred.resolve(angular.copy(card));
          }, 200);
          return deferred.promise;
        }
      };
    }]);
})();