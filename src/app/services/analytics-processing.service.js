(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsProcessingService', ['TransactionDataService', '$q', 'AuthService', function(TransactionDataService, $q, AuthService) {
      var self = this;
      
      self.getCategorySpending = function(dateRange) {
        var deferred = $q.defer();
        TransactionDataService.getTransactions(AuthService.getUserId(), dateRange)
          .then(function(transactions) {
            var categoryMap = {};
            var totalSpend = 0;
            transactions.forEach(function(t) {
              if (!categoryMap[t.category]) {
                categoryMap[t.category] = {category: t.category, totalSpend: 0, transactionCount: 0, percentage: 0};
              }
              categoryMap[t.category].totalSpend += t.amount;
              categoryMap[t.category].transactionCount++;
              totalSpend += t.amount;
            });
            var categoryArray = Object.values(categoryMap);
            categoryArray.forEach(function(cat) {
              cat.percentage = totalSpend > 0 ? ((cat.totalSpend / totalSpend) * 100).toFixed(2) : 0;
            });
            categoryArray.sort(function(a, b) { return b.totalSpend - a.totalSpend; });
            deferred.resolve(categoryArray);
          })
          .catch(function(err) {
            deferred.reject(err);
          });
        return deferred.promise;
      };
      
      self.getTransactionsByCategory = function(category, dateRange) {
        var deferred = $q.defer();
        TransactionDataService.getTransactions(AuthService.getUserId(), dateRange)
          .then(function(transactions) {
            var filtered = transactions.filter(function(t) { return t.category === category; });
            deferred.resolve(filtered);
          })
          .catch(function(err) {
            deferred.reject(err);
          });
        return deferred.promise;
      };
    }]);
})();