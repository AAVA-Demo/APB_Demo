(function() {
  'use strict';
  angular.module('app.analytics')
    .factory('AnalyticsEngineFactory', ['SpendingCategoriesConstant', function(SpendingCategoriesConstant) {
      return {
        processTransactions: function(transactions, cards) {
          var categorySpending = {};
          var monthlyTrends = {};
          var cardWiseSpend = {};
          _.forEach(SpendingCategoriesConstant.categories, function(cat) {
            categorySpending[cat.name] = { category: cat.name, totalAmount: 0, transactionCount: 0, percentage: 0 };
          });
          _.forEach(cards, function(card) {
            cardWiseSpend[card.cardId] = { cardId: card.cardId, cardName: card.cardName, totalSpend: 0, categoryBreakdown: {} };
          });
          var totalSpend = 0;
          _.forEach(transactions, function(txn) {
            var category = txn.category || 'Miscellaneous';
            if (categorySpending[category]) {
              categorySpending[category].totalAmount += txn.amount;
              categorySpending[category].transactionCount++;
            }
            totalSpend += txn.amount;
            var monthKey = txn.transactionDate.getFullYear() + '-' + (txn.transactionDate.getMonth() + 1).toString().padStart(2, '0');
            if (!monthlyTrends[monthKey]) {
              monthlyTrends[monthKey] = { month: monthKey, totalSpend: 0, categoryBreakdown: {} };
            }
            monthlyTrends[monthKey].totalSpend += txn.amount;
            if (cardWiseSpend[txn.cardId]) {
              cardWiseSpend[txn.cardId].totalSpend += txn.amount;
              if (!cardWiseSpend[txn.cardId].categoryBreakdown[category]) {
                cardWiseSpend[txn.cardId].categoryBreakdown[category] = 0;
              }
              cardWiseSpend[txn.cardId].categoryBreakdown[category] += txn.amount;
            }
          });
          _.forEach(categorySpending, function(cat) {
            cat.percentage = totalSpend > 0 ? (cat.totalAmount / totalSpend * 100).toFixed(2) : 0;
          });
          return {
            categorySpending: _.values(categorySpending),
            monthlyTrends: _.values(monthlyTrends).sort(function(a, b) { return a.month.localeCompare(b.month); }),
            cardWiseSpend: _.values(cardWiseSpend)
          };
        }
      };
    }]);
})();