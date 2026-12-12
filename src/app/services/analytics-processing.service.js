(function() {
  'use strict';
  angular.module('creditCardApp').service('AnalyticsProcessingService', AnalyticsProcessingService);
  AnalyticsProcessingService.$inject = ['CategorizationService', 'CATEGORY_CONSTANTS'];
  function AnalyticsProcessingService(CategorizationService, CATEGORY_CONSTANTS) {
    var vm = this;
    vm.processAnalytics = function(transactions) {
      var categoryMap = {};
      CATEGORY_CONSTANTS.forEach(function(cat) {
        categoryMap[cat.key] = {
          category: cat.name,
          totalAmount: 0,
          percentage: 0,
          transactionCount: 0,
          color: cat.color
        };
      });
      var totalSpend = 0;
      transactions.forEach(function(t) {
        var catKey = CategorizationService.categorize(t);
        if (categoryMap[catKey]) {
          categoryMap[catKey].totalAmount += t.amount || 0;
          categoryMap[catKey].transactionCount += 1;
          totalSpend += t.amount || 0;
        }
      });
      var categoryBreakdown = Object.values(categoryMap).map(function(cat) {
        cat.percentage = totalSpend > 0 ? (cat.totalAmount / totalSpend * 100).toFixed(2) : 0;
        return cat;
      }).filter(function(cat) {
        return cat.totalAmount > 0;
      });
      var topCategory = categoryBreakdown.reduce(function(max, cat) {
        return cat.totalAmount > max.totalAmount ? cat : max;
      }, {totalAmount: 0, category: 'None'});
      return {
        totalSpend: totalSpend,
        categoryBreakdown: categoryBreakdown,
        topCategory: topCategory.category,
        calculatedAt: new Date().toISOString()
      };
    };
  }
})();