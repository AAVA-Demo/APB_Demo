(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardDataFactory', ['$http', '$q', function($http, $q) {
    const factory = {};
    factory.fetchAllCards = function() {
      const deferred = $q.defer();
      $http.get('/api/cards').then(function(response) {
        deferred.resolve(response.data);
      }, function(error) {
        const mockCards = [
          {
            cardId: 'card-001',
            cardNumber: '**** **** **** 1234',
            cardType: 'Visa',
            cardStatus: 'Active',
            creditLimit: 50000,
            availableCredit: 35000,
            outstandingAmount: 15000,
            monthlySpend: 12000,
            userId: 'user-001'
          },
          {
            cardId: 'card-002',
            cardNumber: '**** **** **** 5678',
            cardType: 'Mastercard',
            cardStatus: 'Active',
            creditLimit: 100000,
            availableCredit: 70000,
            outstandingAmount: 30000,
            monthlySpend: 25000,
            userId: 'user-001'
          },
          {
            cardId: 'card-003',
            cardNumber: '**** **** **** 9012',
            cardType: 'Amex',
            cardStatus: 'Active',
            creditLimit: 75000,
            availableCredit: 50000,
            outstandingAmount: 25000,
            monthlySpend: 18000,
            userId: 'user-001'
          }
        ];
        deferred.resolve(mockCards);
      });
      return deferred.promise;
    };
    factory.fetchCards = function(cardIds) {
      const deferred = $q.defer();
      factory.fetchAllCards().then(function(allCards) {
        const filteredCards = allCards.filter(card => cardIds.indexOf(card.cardId) !== -1);
        deferred.resolve(filteredCards);
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
    return factory;
  }]);
})();