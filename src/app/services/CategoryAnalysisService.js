(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategoryAnalysisService', [function() {
      var categoryColors = {
        'Food & Dining': '#FF6384',
        'Fuel': '#36A2EB',
        'Shopping': '#FFCE56',
        'Travel': '#4BC0C0',
        'Entertainment': '#9966FF',
        'Utilities': '#FF9F40',
        'Healthcare': '#FF6384',
        'Education': '#C9CBCF',
        'Miscellaneous': '#4BC0C0'
      };
      this.analyzeByCategory = function(transactions) {
        var categoryMap = {};
        var total = 0;
        transactions.forEach(function(txn) {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = {category: txn.category, totalAmount: 0, transactionCount: 0, color: categoryColors[txn.category] || '#000000'};
          }
          categoryMap[txn.category].totalAmount += txn.amount;
          categoryMap[txn.category].transactionCount++;
          total += txn.amount;
        });
        var result = Object.values(categoryMap);
        result.forEach(function(cat) {
          cat.percentage = total > 0 ? (cat.totalAmount / total) * 100 : 0;
        });
        return result.sort(function(a, b) { return b.totalAmount - a.totalAmount; });
      };
    }]);
})();