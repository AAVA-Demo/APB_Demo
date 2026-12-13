(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('CategorizationService', [CategorizationService]);
  function CategorizationService() {
    var service = {
      validateCategories: validateCategories
    };
    var validCategories = [
      'Food & Dining',
      'Fuel',
      'Shopping',
      'Travel',
      'Entertainment',
      'Utilities',
      'Healthcare',
      'Education',
      'Miscellaneous'
    ];
    return service;
    function validateCategories(transactions) {
      return transactions.map(function(txn) {
        if (!txn.category || validCategories.indexOf(txn.category) === -1) {
          txn.category = 'Miscellaneous';
        }
        return txn;
      });
    }
  }
})();