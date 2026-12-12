(function() {
  'use strict';
  angular.module('creditCardApp').service('CardAnalyticsService', ['TransactionService', '$q', CardAnalyticsService]);
  function CardAnalyticsService(TransactionService, $q) {
    var self = this;
    self.getCardAnalytics = function(cardIds) {
      var promises = [];
      angular.forEach(cardIds, function(cardId) {
        promises.push(self.getCardAnalytic(cardId));
      });
      return $q.all(promises);
    };
    self.getCardAnalytic = function(cardId) {
      return TransactionService.getCardTransactions(cardId).then(function(transactions) {
        var monthlySpend = 0;
        var transactionCount = transactions.length;
        var categoryCount = {};
        angular.forEach(transactions, function(txn) {
          monthlySpend += txn.amount || 0;
          var category = txn.category || 'Miscellaneous';
          categoryCount[category] = (categoryCount[category] || 0) + 1;
        });
        var topCategory = '';
        var maxCount = 0;
        angular.forEach(categoryCount, function(count, category) {
          if (count > maxCount) {
            maxCount = count;
            topCategory = category;
          }
        });
        return {
          cardId: cardId,
          monthlySpend: monthlySpend,
          transactionCount: transactionCount,
          topCategory: topCategory
        };
      }).catch(function(error) {
        console.error('Error getting card analytics for', cardId, error);
        return { cardId: cardId, monthlySpend: 0, transactionCount: 0, topCategory: '' };
      });
    };
  }
})();