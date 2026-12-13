(function() {
  'use strict';
  angular.module('analyticsModule').service('CategoryService', [function() {
    var self = this;
    var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    self.categorizeTransactions = function(transactions) {
      var groups = {};
      categories.forEach(function(cat) {
        groups[cat] = [];
      });
      transactions.forEach(function(t) {
        var cat = t.category || 'Miscellaneous';
        if (!groups[cat]) {
          groups['Miscellaneous'].push(t);
        } else {
          groups[cat].push(t);
        }
      });
      return groups;
    };
    self.getCategories = function() {
      return categories;
    };
  }]);
})();