(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('DataAggregatorFactory', ['CategorizationService', function(CategorizationService) {
      return {
        aggregateByCategory: function(transactions) {
          const categoryMap = {};
          transactions.forEach(function(transaction) {
            const category = CategorizationService.categorize(transaction);
            if (!categoryMap[category]) {
              categoryMap[category] = { category: category, amount: 0, transactionCount: 0 };
            }
            categoryMap[category].amount += transaction.amount;
            categoryMap[category].transactionCount += 1;
          });
          return Object.values(categoryMap);
        },
        aggregateByMonth: function(transactions) {
          const monthMap = {};
          transactions.forEach(function(transaction) {
            const date = new Date(transaction.transactionDate);
            const monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
            if (!monthMap[monthKey]) {
              monthMap[monthKey] = { month: monthKey, amount: 0, transactionCount: 0 };
            }
            monthMap[monthKey].amount += transaction.amount;
            monthMap[monthKey].transactionCount += 1;
          });
          return Object.values(monthMap).sort((a, b) => a.month.localeCompare(b.month));
        },
        aggregateByCard: function(transactions) {
          const cardMap = {};
          transactions.forEach(function(transaction) {
            const cardId = transaction.cardId;
            if (!cardMap[cardId]) {
              cardMap[cardId] = { cardId: cardId, amount: 0, transactionCount: 0 };
            }
            cardMap[cardId].amount += transaction.amount;
            cardMap[cardId].transactionCount += 1;
          });
          return Object.values(cardMap);
        }
      };
    }]);
})();