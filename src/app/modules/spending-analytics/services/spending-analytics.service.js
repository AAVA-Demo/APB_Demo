(function() {
  'use strict';
  angular.module('spendingAnalytics.module')
    .service('SpendingAnalyticsService', ['ApiService', 'TransactionCategorizationFactory', '$q', function(ApiService, TransactionCategorizationFactory, $q) {
      const self = this;
      self.getCategorySpending = function(month) {
        const deferred = $q.defer();
        const params = month ? {month: month} : {};
        ApiService.get('/api/transactions', params).then(function(transactions) {
          const categoryMap = {};
          const categories = TransactionCategorizationFactory.getCategories();
          categories.forEach(function(cat) {
            categoryMap[cat] = {category: cat, totalSpent: 0, transactionCount: 0, percentageOfTotal: 0};
          });
          let totalSpending = 0;
          transactions.forEach(function(txn) {
            const cat = txn.category || 'Miscellaneous';
            if (TransactionCategorizationFactory.validateCategory(cat)) {
              categoryMap[cat].totalSpent += txn.amount || 0;
              categoryMap[cat].transactionCount += 1;
              totalSpending += txn.amount || 0;
            }
          });
          const categorySummaries = [];
          for (let cat in categoryMap) {
            if (totalSpending > 0) {
              categoryMap[cat].percentageOfTotal = (categoryMap[cat].totalSpent / totalSpending) * 100;
            }
            categorySummaries.push(categoryMap[cat]);
          }
          deferred.resolve({categorySummaries: categorySummaries, totalSpending: totalSpending});
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();