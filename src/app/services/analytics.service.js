(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['CategorizationFactory', function(CategorizationFactory) {
      this.aggregateByCategory = function(transactions) {
        var categoryMap = {};
        var total = 0;
        
        transactions.forEach(function(txn) {
          var category = txn.category || CategorizationFactory.categorize(txn);
          if (!categoryMap[category]) {
            categoryMap[category] = {category: category, totalAmount: 0, transactionCount: 0, percentage: 0};
          }
          categoryMap[category].totalAmount += txn.amount;
          categoryMap[category].transactionCount++;
          total += txn.amount;
        });
        
        var summaries = Object.keys(categoryMap).map(function(key) {
          var summary = categoryMap[key];
          summary.percentage = total > 0 ? (summary.totalAmount / total * 100).toFixed(2) : 0;
          return summary;
        });
        
        return summaries;
      };
      
      this.aggregateByMonth = function(transactions) {
        var monthMap = {};
        transactions.forEach(function(txn) {
          var month = new Date(txn.date).toLocaleString('default', {month: 'short'});
          if (!monthMap[month]) {
            monthMap[month] = 0;
          }
          monthMap[month] += txn.amount;
        });
        return Object.keys(monthMap).map(function(month) {
          return {month: month, amount: monthMap[month]};
        });
      };
    }]);