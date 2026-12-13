(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('dashboardIntegrationService', ['transactionDataService', function(transactionDataService) {
      var self = this;
      
      self.getSpendingMetrics = function(dateRange) {
        return transactionDataService.fetchTransactions(dateRange)
          .then(function(transactions) {
            var totalSpend = 0;
            angular.forEach(transactions, function(txn) {
              totalSpend += txn.amount;
            });
            return {totalSpend: totalSpend, transactionCount: transactions.length};
          });
      };
    }]);
})();