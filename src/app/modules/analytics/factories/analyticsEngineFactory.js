(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('analyticsEngineFactory', [function() {
      return {
        aggregateByMonth: function(transactions) {
          const monthlyData = {};
          transactions.forEach(function(txn) {
            const monthKey = new Date(txn.timestamp).toISOString().slice(0, 7);
            if (!monthlyData[monthKey]) {
              monthlyData[monthKey] = 0;
            }
            monthlyData[monthKey] += txn.amount;
          });
          return Object.keys(monthlyData).sort().map(function(month) {
            return { month: month, totalSpend: monthlyData[month] };
          });
        },
        aggregateByCategory: function(transactions) {
          const categoryData = {};
          const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
          categories.forEach(function(cat) {
            categoryData[cat] = 0;
          });
          transactions.forEach(function(txn) {
            const category = txn.category || 'Miscellaneous';
            if (categoryData.hasOwnProperty(category)) {
              categoryData[category] += txn.amount;
            } else {
              categoryData['Miscellaneous'] += txn.amount;
            }
          });
          return Object.keys(categoryData).map(function(category) {
            return { category: category, totalSpend: categoryData[category] };
          });
        }
      };
    }]);
})();