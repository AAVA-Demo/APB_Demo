angular.module('creditCardApp').factory('aggregationService', ['transactionService', 'categoryService', '$q', function(transactionService, categoryService, $q) {
  var service = {
    getSpendingAnalytics: function(userId, months) {
      var deferred = $q.defer();
      $q.all([
        transactionService.getTransactionHistory(userId, months),
        categoryService.getCategoryMappings()
      ]).then(function(results) {
        var historyData = results[0];
        var categories = results[1];
        var categoryBreakdown = {};
        var totalSpend = 0;
        historyData.transactions.forEach(function(txn) {
          if (!categoryBreakdown[txn.category]) {
            categoryBreakdown[txn.category] = {category: txn.category, amount: 0, transactionCount: 0};
          }
          categoryBreakdown[txn.category].amount += txn.amount;
          categoryBreakdown[txn.category].transactionCount++;
          totalSpend += txn.amount;
        });
        var categoryArray = [];
        for (var cat in categoryBreakdown) {
          var item = categoryBreakdown[cat];
          item.amount = parseFloat(item.amount.toFixed(2));
          item.percentage = parseFloat(((item.amount / totalSpend) * 100).toFixed(2));
          categoryArray.push(item);
        }
        var analytics = {
          monthlyTrends: historyData.monthlyTrends,
          categoryBreakdown: categoryArray,
          categories: categories
        };
        deferred.resolve(analytics);
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    }
  };
  return service;
}]);