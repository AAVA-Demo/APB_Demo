(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .service('CategorizationService', ['CATEGORY_CONFIG', function(CATEGORY_CONFIG) {
      var self = this;
      self.categorizeTransactions = function(transactions) {
        return transactions.map(function(txn) {
          var category = 'Miscellaneous';
          var mcc = txn.merchantCategory;
          if (mcc === '5411' || mcc === '5812') {
            category = 'Food & Dining';
          } else if (mcc === '5541') {
            category = 'Fuel';
          } else if (mcc === '5311') {
            category = 'Shopping';
          } else if (mcc >= '3000' && mcc <= '3999') {
            category = 'Travel';
          } else if (mcc === '7832') {
            category = 'Entertainment';
          } else if (mcc === '4900') {
            category = 'Utilities';
          } else if (mcc === '8011') {
            category = 'Healthcare';
          } else if (mcc === '8211') {
            category = 'Education';
          }
          txn.category = category;
          return txn;
        });
      };
    }]);
})();