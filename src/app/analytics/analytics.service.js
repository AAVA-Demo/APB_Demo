(function() {
  'use strict';
  angular.module('app.analytics').service('AnalyticsService', ['TransactionFactory', 'CategoryEngine', '$q', function(TransactionFactory, CategoryEngine, $q) {
    this.getCategorySpending = function() {
      return TransactionFactory.getTransactions().then(transactions => {
        return CategoryEngine.categorize(transactions);
      });
    };
  }]);
})();