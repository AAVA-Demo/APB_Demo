(function() {
  'use strict';
  angular.module('creditCardApp').service('CardAnalyticsService', ['$http', '$q', 'TransactionDataService', 'CategoryClassificationFactory', function($http, $q, TransactionDataService, CategoryClassificationFactory) {
    this.getCardAnalytics = function(cardId) {
      return $http.get('/api/cards/' + cardId + '/analytics').then(function(response) {
        return response.data;
      }).catch(function() {
        return TransactionDataService.getTransactionsByCard(cardId).then(function(transactions) {
          var classified = CategoryClassificationFactory.classifyTransactions(transactions);
          var categoryBreakdown = CategoryClassificationFactory.aggregateByCategory(classified);
          return {
            cardId: cardId,
            categoryBreakdown: categoryBreakdown,
            totalTransactions: transactions.length
          };
        });
      });
    };
    this.compareCards = function(cardIds) {
      var promises = cardIds.map(function(id) {
        return this.getCardAnalytics(id);
      }, this);
      return $q.all(promises).then(function(results) {
        var totalLimit = 0, totalOutstanding = 0, totalSpend = 0;
        results.forEach(function(r) {
          totalLimit += r.creditLimit || 0;
          totalOutstanding += r.outstandingAmount || 0;
          totalSpend += r.monthlySpend || 0;
        });
        return {
          cards: results,
          comparisonMetrics: {
            totalCreditLimit: totalLimit,
            totalOutstanding: totalOutstanding,
            totalMonthlySpend: totalSpend,
            averageUtilization: totalLimit > 0 ? (totalOutstanding / totalLimit * 100).toFixed(2) : 0
          }
        };
      });
    };
  }]);
})();