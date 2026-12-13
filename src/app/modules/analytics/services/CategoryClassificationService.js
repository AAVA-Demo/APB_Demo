(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('CategoryClassificationService', ['$q', 'CATEGORY_CONSTANTS', function($q, CATEGORY_CONSTANTS) {
      const self = this;
      self.validateCategories = function(transactions) {
        const validated = transactions.map(function(txn) {
          if (!txn.category || CATEGORY_CONSTANTS.indexOf(txn.category) === -1) {
            txn.category = 'Miscellaneous';
          }
          return txn;
        });
        return $q.resolve(validated);
      };
    }]);
})();