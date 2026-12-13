(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionAggregationService', ['TransactionDataService', 'CategoryClassifier', '$q', function(TransactionDataService, CategoryClassifier, $q) {
    var self = this;
    self.getAggregatedData = function(filter) {
      var deferred = $q.defer();
      TransactionDataService.fetchTransactions(filter).then(function(transactions) {
        var categorizedTransactions = CategoryClassifier.classify(transactions);
        var aggregated = {};
        categorizedTransactions.forEach(function(txn) {
          if (!aggregated[txn.category]) {
            aggregated[txn.category] = {
              category: txn.category,
              totalAmount: 0,
              transactionCount: 0,
              monthlyBreakdown: {}
            };
          }
          aggregated[txn.category].totalAmount += txn.amount;
          aggregated[txn.category].transactionCount++;
          var monthKey = new Date(txn.date).toISOString().substring(0, 7);
          if (!aggregated[txn.category].monthlyBreakdown[monthKey]) {
            aggregated[txn.category].monthlyBreakdown[monthKey] = 0;
          }
          aggregated[txn.category].monthlyBreakdown[monthKey] += txn.amount;
        });
        var result = Object.keys(aggregated).map(function(key) {
          var item = aggregated[key];
          item.totalAmount = parseFloat(item.totalAmount.toFixed(2));
          var monthlyArray = Object.keys(item.monthlyBreakdown).map(function(month) {
            return {month: month, amount: parseFloat(item.monthlyBreakdown[month].toFixed(2))};
          });
          item.monthlyBreakdown = monthlyArray;
          return item;
        });
        deferred.resolve(result);
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();