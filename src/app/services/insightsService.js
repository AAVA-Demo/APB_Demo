(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('InsightsService', ['TransactionService', 'CategorizationService', '$q', function(TransactionService, CategorizationService, $q) {
      this.getSpendingInsights = function(userId) {
        return TransactionService.getTransactions(userId).then(function(transactions) {
          const categorized = CategorizationService.categorizeTransactions(transactions);
          const categoryMap = {};
          const monthMap = {};
          const cardMap = {};
          let totalSpend = 0;
          categorized.forEach(function(txn) {
            totalSpend += txn.amount;
            if (!categoryMap[txn.category]) {
              categoryMap[txn.category] = { category: txn.category, amount: 0, percentage: 0 };
            }
            categoryMap[txn.category].amount += txn.amount;
            const month = txn.date.substring(0, 7);
            if (!monthMap[month]) {
              monthMap[month] = { month: month, totalSpend: 0 };
            }
            monthMap[month].totalSpend += txn.amount;
            if (!cardMap[txn.cardId]) {
              cardMap[txn.cardId] = { cardId: txn.cardId, cardName: txn.cardName, spend: 0 };
            }
            cardMap[txn.cardId].spend += txn.amount;
          });
          const categoryBreakdown = Object.values(categoryMap).map(function(cat) {
            cat.percentage = totalSpend > 0 ? parseFloat(((cat.amount / totalSpend) * 100).toFixed(2)) : 0;
            return cat;
          });
          return {
            userId: userId,
            totalSpend: totalSpend,
            categoryBreakdown: categoryBreakdown,
            monthlyTrends: Object.values(monthMap),
            cardWiseSpend: Object.values(cardMap)
          };
        });
      };
      this.getCategoryInsight = function(category, transactions) {
        const filtered = transactions.filter(t => t.category === category);
        const merchantMap = {};
        let totalAmount = 0;
        filtered.forEach(function(txn) {
          totalAmount += txn.amount;
          if (!merchantMap[txn.merchant]) {
            merchantMap[txn.merchant] = { merchant: txn.merchant, amount: 0 };
          }
          merchantMap[txn.merchant].amount += txn.amount;
        });
        const topMerchants = Object.values(merchantMap).sort((a, b) => b.amount - a.amount).slice(0, 5);
        return {
          category: category,
          totalAmount: totalAmount,
          percentage: 0,
          transactionCount: filtered.length,
          topMerchants: topMerchants
        };
      };
    }]);
})();