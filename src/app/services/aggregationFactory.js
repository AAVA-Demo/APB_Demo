(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('aggregationFactory', ['categorizationService', function(categorizationService) {
      return {
        aggregateByMonthCardCategory: function(transactions) {
          if (!transactions || transactions.length === 0) {
            return {
              monthlyTrends: [],
              cardWiseSpend: [],
              categoryWiseSpend: []
            };
          }
          const monthlyMap = new Map();
          const cardMap = new Map();
          const categoryMap = new Map();
          transactions.forEach(function(tx) {
            const date = new Date(tx.date);
            const monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
            monthlyMap.set(monthKey, (monthlyMap.get(monthKey) || 0) + tx.amount);
            cardMap.set(tx.cardId, (cardMap.get(tx.cardId) || 0) + tx.amount);
            const category = categorizationService.categorizeTransaction(tx);
            categoryMap.set(category, (categoryMap.get(category) || 0) + tx.amount);
          });
          const monthlyTrends = Array.from(monthlyMap.entries()).map(function(entry) {
            return { month: entry[0], totalSpend: entry[1] };
          }).sort(function(a, b) {
            return a.month.localeCompare(b.month);
          });
          const cardWiseSpend = Array.from(cardMap.entries()).map(function(entry) {
            return { cardId: entry[0], totalSpend: entry[1] };
          });
          const categoryWiseSpend = Array.from(categoryMap.entries()).map(function(entry) {
            return { category: entry[0], totalSpend: entry[1] };
          });
          return {
            monthlyTrends: monthlyTrends,
            cardWiseSpend: cardWiseSpend,
            categoryWiseSpend: categoryWiseSpend
          };
        }
      };
    }]);
})();