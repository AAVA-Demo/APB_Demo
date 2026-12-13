(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsEngineService', ['TransactionFactory', 'CategorizationService', '$q', function(TransactionFactory, CategorizationService, $q) {
      var self = this;
      self.getCategorySpending = function(startDate, endDate) {
        var deferred = $q.defer();
        TransactionFactory.fetchTransactions(startDate, endDate)
          .then(function(transactions) {
            var categoryMap = {};
            transactions.forEach(function(txn) {
              var category = CategorizationService.categorizeTransaction(txn);
              if (!categoryMap[category]) {
                categoryMap[category] = { category: category, totalAmount: 0, transactionCount: 0 };
              }
              categoryMap[category].totalAmount += txn.amount;
              categoryMap[category].transactionCount++;
            });
            var totalAmount = Object.values(categoryMap).reduce(function(sum, cat) { return sum + cat.totalAmount; }, 0);
            var categorySpending = Object.values(categoryMap).map(function(cat) {
              cat.percentage = totalAmount > 0 ? (cat.totalAmount / totalAmount * 100).toFixed(2) : 0;
              return cat;
            });
            deferred.resolve(categorySpending);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
      self.getMonthlyTrends = function(months) {
        var deferred = $q.defer();
        var trends = [];
        var currentDate = new Date();
        for (var i = months - 1; i >= 0; i--) {
          var date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
          var monthName = date.toLocaleString('default', { month: 'short' });
          trends.push({
            month: monthName,
            year: date.getFullYear(),
            totalSpend: Math.random() * 3000 + 1000,
            categoryBreakdown: []
          });
        }
        deferred.resolve(trends);
        return deferred.promise;
      };
    }]);
})();