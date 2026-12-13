(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('visualizationService', ['categorizationService', function(categorizationService) {
      var self = this;
      
      self.prepareCategoryChartData = function(transactions) {
        var categoryTotals = {};
        var totalSpend = 0;
        
        angular.forEach(transactions, function(txn) {
          var cat = txn.category || 'Miscellaneous';
          if (!categoryTotals[cat]) {
            categoryTotals[cat] = {category: cat, totalAmount: 0, transactionCount: 0, percentage: 0};
          }
          categoryTotals[cat].totalAmount += txn.amount;
          categoryTotals[cat].transactionCount++;
          totalSpend += txn.amount;
        });
        
        angular.forEach(categoryTotals, function(cat) {
          cat.percentage = totalSpend > 0 ? (cat.totalAmount / totalSpend * 100).toFixed(2) : 0;
        });
        
        return {
          labels: Object.keys(categoryTotals),
          data: Object.keys(categoryTotals).map(function(k) { return categoryTotals[k].totalAmount; }),
          details: categoryTotals
        };
      };
      
      self.prepareTrendChartData = function(transactions) {
        var monthlyTotals = {};
        
        angular.forEach(transactions, function(txn) {
          var monthKey = new Date(txn.transactionDate).toISOString().substring(0, 7);
          if (!monthlyTotals[monthKey]) {
            monthlyTotals[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: {}};
          }
          monthlyTotals[monthKey].totalSpend += txn.amount;
          var cat = txn.category || 'Miscellaneous';
          if (!monthlyTotals[monthKey].categoryBreakdown[cat]) {
            monthlyTotals[monthKey].categoryBreakdown[cat] = 0;
          }
          monthlyTotals[monthKey].categoryBreakdown[cat] += txn.amount;
        });
        
        var sortedMonths = Object.keys(monthlyTotals).sort();
        return {
          labels: sortedMonths,
          data: sortedMonths.map(function(m) { return monthlyTotals[m].totalSpend; }),
          details: monthlyTotals
        };
      };
    }]);
})();