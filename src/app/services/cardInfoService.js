(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('cardInfoService', ['$http', '$q', 'API_CONFIG', 'authService', function($http, $q, API_CONFIG, authService) {
      var service = {
        getCardDetails: getCardDetails,
        getAllCards: getAllCards
      };
      return service;
      function getAllCards() {
        var deferred = $q.defer();
        var mockCards = [
          {
            cardId: 'CC001',
            userId: 'U001',
            cardName: 'Visa Platinum',
            maskedNumber: '**** **** **** 1234',
            cardType: 'Visa',
            creditLimit: 50000,
            availableCredit: 35000,
            outstandingAmount: 15000,
            monthlySpend: 8500,
            status: 'active'
          },
          {
            cardId: 'CC002',
            userId: 'U001',
            cardName: 'MasterCard Gold',
            maskedNumber: '**** **** **** 5678',
            cardType: 'MasterCard',
            creditLimit: 100000,
            availableCredit: 70000,
            outstandingAmount: 30000,
            monthlySpend: 12000,
            status: 'active'
          },
          {
            cardId: 'CC003',
            userId: 'U001',
            cardName: 'Amex Blue',
            maskedNumber: '**** ****** *9012',
            cardType: 'Amex',
            creditLimit: 75000,
            availableCredit: 50000,
            outstandingAmount: 25000,
            monthlySpend: 9500,
            status: 'active'
          }
        ];
        setTimeout(function() {
          deferred.resolve(mockCards);
        }, 500);
        return deferred.promise;
      }
      function getCardDetails(cardId) {
        var deferred = $q.defer();
        getAllCards().then(function(cards) {
          var card = cards.find(function(c) { return c.cardId === cardId; });
          if (card) {
            deferred.resolve(card);
          } else {
            deferred.reject('Card not found');
          }
        });
        return deferred.promise;
      }
    }]);
})();