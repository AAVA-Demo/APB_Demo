(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .service('AnalyticsService', ['$q', 'TransactionDataService', 'DataAggregationFactory', function($q, TransactionDataService, DataAggregationFactory) {
      this.getSpendingAnalytics = function(userId, months) {
        const deferred = $q.defer();
        TransactionDataService.fetchTransactions(userId, months)
          .then(function(transactions) {
            const categoryBreakdown = DataAggregationFactory.aggregateByCategory(transactions);
            const monthlyTrend = DataAggregationFactory.aggregateByMonth(transactions);
            const totalSpend = transactions.reduce(function(sum, t) { return sum + t.amount; }, 0);
            const topCategory = categoryBreakdown.length > 0 ? categoryBreakdown[0].category : 'N/A';
            const analyticsData = {
              categoryBreakdown: categoryBreakdown,
              monthlyTrend: monthlyTrend,
              totalSpend: totalSpend,
              transactionCount: transactions.length,
              topCategory: topCategory,
              dateRange: {
                start: new Date(new Date().setMonth(new Date().getMonth() - months)),
                end: new Date()
              }
            };
            deferred.resolve(analyticsData);
          })
          .catch(function(err) {
            deferred.reject(err);
          });
        return deferred.promise;
      };
    }]);
})();