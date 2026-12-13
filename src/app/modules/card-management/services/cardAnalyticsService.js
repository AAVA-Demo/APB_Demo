(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('cardAnalyticsService', ['$q', 'cardDataFactory', function($q, cardDataFactory) {
      var service = this;
      var mockTransactions = {
        'CC001': [
          {amount: 2500, category: 'Food & Dining', date: '2024-01-15'},
          {amount: 3000, category: 'Shopping', date: '2024-01-20'},
          {amount: 4000, category: 'Fuel', date: '2024-01-25'},
          {amount: 3000, category: 'Entertainment', date: '2024-01-28'}
        ],
        'CC002': [
          {amount: 5000, category: 'Travel', date: '2024-01-10'},
          {amount: 4000, category: 'Shopping', date: '2024-01-18'},
          {amount: 6000, category: 'Food & Dining', date: '2024-01-22'},
          {amount: 3000, category: 'Utilities', date: '2024-01-30'}
        ],
        'CC003': [
          {amount: 8000, category: 'Travel', date: '2024-01-12'},
          {amount: 5000, category: 'Shopping', date: '2024-01-16'},
          {amount: 6000, category: 'Entertainment', date: '2024-01-24'},
          {amount: 3000, category: 'Healthcare', date: '2024-01-29'}
        ]
      };
      service.getCardAnalytics = function(cardId) {
        var transactions = mockTransactions[cardId] || [];
        var categoryBreakdown = {};
        var totalSpend = 0;
        transactions.forEach(function(txn) {
          totalSpend += txn.amount;
          if (!categoryBreakdown[txn.category]) {
            categoryBreakdown[txn.category] = 0;
          }
          categoryBreakdown[txn.category] += txn.amount;
        });
        var categoryArray = Object.keys(categoryBreakdown).map(function(cat) {
          return {
            category: cat,
            amount: categoryBreakdown[cat],
            percentage: ((categoryBreakdown[cat] / totalSpend) * 100).toFixed(1)
          };
        });
        return $q.resolve({
          cardId: cardId,
          totalSpend: totalSpend,
          transactionCount: transactions.length,
          averageTransactionAmount: transactions.length > 0 ? totalSpend / transactions.length : 0,
          categoryBreakdown: categoryArray,
          spendTrend: [
            {month: 'Nov', amount: totalSpend * 0.8},
            {month: 'Dec', amount: totalSpend * 0.9},
            {month: 'Jan', amount: totalSpend}
          ]
        });
      };
    }]);
})();