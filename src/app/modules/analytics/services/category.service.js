(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CategoryService', [function() {
      var categories = [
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
      var service = {
        getCategories: getCategories,
        aggregateByCategory: aggregateByCategory
      };
      return service;

      function getCategories() {
        return categories;
      }

      function aggregateByCategory(transactions) {
        var categoryMap = {};
        categories.forEach(function(cat) {
          categoryMap[cat] = {category: cat, amount: 0, transactionCount: 0, percentage: 0};
        });
        var totalSpend = 0;
        transactions.forEach(function(txn) {
          var cat = txn.category || 'Miscellaneous';
          if (categoryMap[cat]) {
            categoryMap[cat].amount += txn.amount || 0;
            categoryMap[cat].transactionCount += 1;
            totalSpend += txn.amount || 0;
          }
        });
        var result = [];
        categories.forEach(function(cat) {
          var catData = categoryMap[cat];
          catData.percentage = totalSpend > 0 ? ((catData.amount / totalSpend) * 100).toFixed(2) : 0;
          result.push(catData);
        });
        return result;
      }
    }]);
})();