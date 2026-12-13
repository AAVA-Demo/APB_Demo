(function() {
  'use strict';
  angular.module('analytics.module').service('DataAggregationService', ['$q', 'TransactionApiService', 'CategorizationFactory', function($q, TransactionApiService, CategorizationFactory) {
    var self = this;
    self.getSpendingAnalytics = function(userId, dateRange) {
      var deferred = $q.defer();
      TransactionApiService.fetchTransactions(userId, dateRange)
        .then(function(transactions) {
          var categorized = CategorizationFactory.categorizeTransactions(transactions);
          var analytics = self.aggregateData(categorized, dateRange);
          deferred.resolve(analytics);
        }, function(error) {
          deferred.reject(error);
        });
      return deferred.promise;
    };
    self.aggregateData = function(transactions, dateRange) {
      var categoryMap = {};
      var monthlyMap = {};
      var cardMap = {};
      transactions.forEach(function(txn) {
        if (!categoryMap[txn.category]) {
          categoryMap[txn.category] = {category: txn.category, amount: 0, transactionCount: 0, percentage: 0};
        }
        categoryMap[txn.category].amount += txn.amount;
        categoryMap[txn.category].transactionCount++;
        var month = txn.date.substring(0, 7);
        if (!monthlyMap[month]) {
          monthlyMap[month] = {month: month, totalSpend: 0, categoryBreakdown: {}};
        }
        monthlyMap[month].totalSpend += txn.amount;
        if (!monthlyMap[month].categoryBreakdown[txn.category]) {
          monthlyMap[month].categoryBreakdown[txn.category] = 0;
        }
        monthlyMap[month].categoryBreakdown[txn.category] += txn.amount;
        if (!cardMap[txn.cardId]) {
          cardMap[txn.cardId] = {cardId: txn.cardId, cardName: 'Card ' + txn.cardId, totalSpend: 0, categoryBreakdown: {}};
        }
        cardMap[txn.cardId].totalSpend += txn.amount;
        if (!cardMap[txn.cardId].categoryBreakdown[txn.category]) {
          cardMap[txn.cardId].categoryBreakdown[txn.category] = 0;
        }
        cardMap[txn.cardId].categoryBreakdown[txn.category] += txn.amount;
      });
      var categorySpending = Object.values(categoryMap);
      var totalSpend = categorySpending.reduce(function(sum, cat) { return sum + cat.amount; }, 0);
      categorySpending.forEach(function(cat) {
        cat.percentage = totalSpend > 0 ? (cat.amount / totalSpend) * 100 : 0;
      });
      return {
        userId: userId,
        dateRange: dateRange,
        categorySpending: categorySpending,
        monthlyTrends: Object.values(monthlyMap),
        cardWiseSpending: Object.values(cardMap)
      };
    };
  }]);
})();