(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DataAggregationService', ['CategoryClassificationService', function(CategoryClassificationService) {
      this.aggregateByCategory = function(transactions) {
        var categoryMap = {};
        var total = transactions.reduce(function(sum, t) { return sum + t.amount; }, 0);
        transactions.forEach(function(transaction) {
          var category = CategoryClassificationService.mapToCategory(transaction);
          if (!categoryMap[category]) {
            categoryMap[category] = { category: category, amount: 0, transactionCount: 0 };
          }
          categoryMap[category].amount += transaction.amount;
          categoryMap[category].transactionCount++;
        });
        return Object.keys(categoryMap).map(function(key) {
          var cat = categoryMap[key];
          cat.percentage = total > 0 ? (cat.amount / total * 100).toFixed(2) : 0;
          return cat;
        });
      };
      this.aggregateByMonth = function(transactions) {
        var monthMap = {};
        transactions.forEach(function(transaction) {
          var date = new Date(transaction.date);
          var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = { month: monthKey, totalSpend: 0 };
          }
          monthMap[monthKey].totalSpend += transaction.amount;
        });
        return Object.keys(monthMap).sort().map(function(key) { return monthMap[key]; });
      };
      this.aggregateByCard = function(transactions) {
        var cardMap = {};
        transactions.forEach(function(transaction) {
          var cardId = transaction.cardId;
          if (!cardMap[cardId]) {
            cardMap[cardId] = {
              cardId: cardId,
              cardNumber: transaction.cardNumber || '****',
              totalSpend: 0
            };
          }
          cardMap[cardId].totalSpend += transaction.amount;
        });
        return Object.keys(cardMap).map(function(key) { return cardMap[key]; });
      };
    }]);
})();