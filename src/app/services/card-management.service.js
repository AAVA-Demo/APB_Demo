(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardManagementService', ['CardAggregationFactory', 'CardTransactionFactory', '$q', function(CardAggregationFactory, CardTransactionFactory, $q) {
      var vm = this;
      var cachedCards = null;
      var cacheTime = null;
      var CACHE_DURATION = 120000;
      vm.getAllCards = function(forceRefresh) {
        var deferred = $q.defer();
        if (!forceRefresh && cachedCards && cacheTime && (Date.now() - cacheTime < CACHE_DURATION)) {
          deferred.resolve(cachedCards);
          return deferred.promise;
        }
        CardAggregationFactory.getCards().then(function(cards) {
          angular.forEach(cards, function(card) {
            if (card.creditLimit && card.creditLimit > 0) {
              card.utilizationPercentage = ((card.outstandingBalance || 0) / card.creditLimit) * 100;
            } else {
              card.utilizationPercentage = 0;
            }
          });
          cachedCards = cards;
          cacheTime = Date.now();
          deferred.resolve(cards);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
      vm.getCardSpendAnalysis = function(cardId) {
        var deferred = $q.defer();
        CardTransactionFactory.getCardTransactions(cardId).then(function(transactions) {
          var categoryBreakdown = {};
          var monthlySpend = 0;
          angular.forEach(transactions, function(txn) {
            monthlySpend += txn.amount || 0;
            var cat = txn.category || 'Miscellaneous';
            if (!categoryBreakdown[cat]) {
              categoryBreakdown[cat] = 0;
            }
            categoryBreakdown[cat] += txn.amount || 0;
          });
          var categoryArray = [];
          angular.forEach(categoryBreakdown, function(amount, category) {
            categoryArray.push({ category: category, amount: amount });
          });
          var analysis = {
            cardId: cardId,
            monthlySpend: monthlySpend,
            categoryBreakdown: categoryArray,
            transactionCount: transactions.length
          };
          deferred.resolve(analysis);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();