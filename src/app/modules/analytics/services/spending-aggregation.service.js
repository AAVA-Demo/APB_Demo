(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('SpendingAggregationService', ['CategoryService', '$filter', function(CategoryService, $filter) {
      this.aggregateByCategory = function(transactions) {
        const categories = CategoryService.getCategories();
        const categoryMap = {};
        categories.forEach(cat => {
          categoryMap[cat] = {category: cat, totalAmount: 0, transactionCount: 0, percentage: 0};
        });
        const totalSpend = transactions.reduce((sum, t) => sum + t.amount, 0);
        transactions.forEach(t => {
          if (categoryMap[t.category]) {
            categoryMap[t.category].totalAmount += t.amount;
            categoryMap[t.category].transactionCount++;
          }
        });
        const result = Object.values(categoryMap);
        result.forEach(cat => {
          cat.percentage = totalSpend > 0 ? (cat.totalAmount / totalSpend * 100).toFixed(2) : 0;
        });
        return result.filter(cat => cat.totalAmount > 0);
      };
      this.aggregateByMonth = function(transactions) {
        const monthMap = {};
        transactions.forEach(t => {
          const monthKey = $filter('date')(t.transactionDate, 'yyyy-MM');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: []};
          }
          monthMap[monthKey].totalSpend += t.amount;
        });
        return Object.values(monthMap).sort((a, b) => a.month.localeCompare(b.month));
      };
      this.aggregateByCard = function(transactions) {
        const cardMap = {};
        transactions.forEach(t => {
          if (!cardMap[t.cardId]) {
            cardMap[t.cardId] = {cardId: t.cardId, cardNumber: t.cardNumber, totalSpend: 0, categoryBreakdown: []};
          }
          cardMap[t.cardId].totalSpend += t.amount;
        });
        return Object.values(cardMap);
      };
    }]);
})();