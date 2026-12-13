(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DataAggregationService', ['CreditCardDataFactory', '$q', function(CreditCardDataFactory, $q) {
      this.getAllCardsData = function() {
        var deferred = $q.defer();
        var result = {};
        CreditCardDataFactory.fetchCards().then(function(cards) {
          result.cards = cards;
          return CreditCardDataFactory.fetchTransactions('current');
        }).then(function(transactions) {
          result.transactions = transactions;
          deferred.resolve(result);
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();