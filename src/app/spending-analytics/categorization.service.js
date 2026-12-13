(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .service('CategorizationService', [function() {
      var self = this;
      self.categorizeTransactions = function(transactions) {
        return transactions.map(function(txn) {
          return angular.extend({}, txn);
        });
      };
    }]);
})();