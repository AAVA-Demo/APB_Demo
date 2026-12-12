(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .service('CategoryClassificationService', ['$filter', function($filter) {
      var vm = this;
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      vm.getCategories = function() {
        return categories;
      };
      vm.classifyTransactions = function(transactions) {
        return transactions.map(function(trans) {
          if (!trans.category || categories.indexOf(trans.category) === -1) {
            trans.category = 'Miscellaneous';
          }
          return trans;
        });
      };
    }]);
})();