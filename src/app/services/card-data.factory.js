(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardDataFactory', ['$http', '$q', function($http, $q) {
      var mockCardDetails = {
        'C001': {cardId: 'C001', cardNumber: '****1234', issuer: 'HDFC Bank', cardType: 'Visa Platinum', creditLimit: 50000, availableCredit: 35000, outstandingBalance: 15000, monthlySpend: 8500, lastTransactionDate: new Date('2024-12-10')},
        'C002': {cardId: 'C002', cardNumber: '****5678', issuer: 'ICICI Bank', cardType: 'MasterCard Gold', creditLimit: 75000, availableCredit: 50000, outstandingBalance: 25000, monthlySpend: 12000, lastTransactionDate: new Date('2024-12-12')},
        'C003': {cardId: 'C003', cardNumber: '****9012', issuer: 'American Express', cardType: 'Amex Platinum', creditLimit: 100000, availableCredit: 70000, outstandingBalance: 30000, monthlySpend: 15500, lastTransactionDate: new Date('2024-12-11')}
      };
      return {
        fetchCardDetails: function(cardIds) {
          var deferred = $q.defer();
          var promises = cardIds.map(function(cardId) {
            var cardDeferred = $q.defer();
            setTimeout(function() {
              cardDeferred.resolve(angular.copy(mockCardDetails[cardId]));
            }, 100);
            return cardDeferred.promise;
          });
          $q.all(promises).then(function(results) {
            deferred.resolve(results);
          });
          return deferred.promise;
        },
        fetchCardById: function(cardId) {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(angular.copy(mockCardDetails[cardId]));
          }, 100);
          return deferred.promise;
        }
      };
    }]);
})();