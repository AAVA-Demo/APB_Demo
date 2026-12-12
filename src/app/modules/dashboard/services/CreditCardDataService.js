(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('CreditCardDataService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var self = this;
      var mockCards = [
        {
          cardId: 'CC001',
          cardNumber: '**** **** **** 1234',
          cardType: 'Visa',
          issuer: 'Chase',
          totalLimit: 10000,
          currentBalance: 3500,
          availableCredit: 6500,
          outstandingAmount: 3500,
          monthlySpend: 1200,
          lastUpdated: new Date()
        },
        {
          cardId: 'CC002',
          cardNumber: '**** **** **** 5678',
          cardType: 'MasterCard',
          issuer: 'Citi',
          totalLimit: 15000,
          currentBalance: 5000,
          availableCredit: 10000,
          outstandingAmount: 5000,
          monthlySpend: 2300,
          lastUpdated: new Date()
        },
        {
          cardId: 'CC003',
          cardNumber: '**** **** **** 9012',
          cardType: 'Amex',
          issuer: 'American Express',
          totalLimit: 20000,
          currentBalance: 7500,
          availableCredit: 12500,
          outstandingAmount: 7500,
          monthlySpend: 3100,
          lastUpdated: new Date()
        }
      ];
      self.fetchAllCards = function() {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(angular.copy(mockCards));
        }, 500);
        return deferred.promise;
      };
      self.fetchCardsByIds = function(cardIds) {
        var deferred = $q.defer();
        setTimeout(function() {
          var filtered = mockCards.filter(function(card) {
            return cardIds.indexOf(card.cardId) !== -1;
          });
          deferred.resolve(angular.copy(filtered));
        }, 500);
        return deferred.promise;
      };
      self.fetchCardById = function(cardId) {
        var deferred = $q.defer();
        setTimeout(function() {
          var card = mockCards.find(function(c) { return c.cardId === cardId; });
          if (card) {
            deferred.resolve(angular.copy(card));
          } else {
            deferred.reject({ message: 'Card not found' });
          }
        }, 500);
        return deferred.promise;
      };
    }]);
})();