(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .service('CardDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      var mockCards = [
        {
          cardId: 'card_001',
          cardType: 'Visa',
          issuer: 'Chase Bank',
          lastFourDigits: '4532',
          cardholderName: 'John Doe',
          creditLimit: 10000,
          availableCredit: 7500,
          outstandingAmount: 2500,
          currentMonthSpend: 1850,
          status: 'active',
          expiryDate: '12/25'
        },
        {
          cardId: 'card_002',
          cardType: 'Mastercard',
          issuer: 'Bank of America',
          lastFourDigits: '8765',
          cardholderName: 'John Doe',
          creditLimit: 15000,
          availableCredit: 12000,
          outstandingAmount: 3000,
          currentMonthSpend: 2340,
          status: 'active',
          expiryDate: '06/26'
        },
        {
          cardId: 'card_003',
          cardType: 'Amex',
          issuer: 'American Express',
          lastFourDigits: '1234',
          cardholderName: 'John Doe',
          creditLimit: 20000,
          availableCredit: 18500,
          outstandingAmount: 1500,
          currentMonthSpend: 980,
          status: 'active',
          expiryDate: '09/27'
        }
      ];
      self.fetchCards = function(userId) {
        var deferred = $q.defer();
        $http.get(API_CONFIG.baseUrl + '/cards?userId=' + userId)
          .then(function(response) {
            deferred.resolve(response.data);
          })
          .catch(function() {
            deferred.resolve(mockCards);
          });
        return deferred.promise;
      };
      self.getCardById = function(cardId) {
        var deferred = $q.defer();
        $http.get(API_CONFIG.baseUrl + '/cards/' + cardId)
          .then(function(response) {
            deferred.resolve(response.data);
          })
          .catch(function() {
            var card = mockCards.find(function(c) { return c.cardId === cardId; });
            deferred.resolve(card || null);
          });
        return deferred.promise;
      };
    }]);
})();