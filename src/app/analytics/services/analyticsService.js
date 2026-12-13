(function() {
  'use strict';
  angular.module('analytics.module')
    .service('analyticsService', ['transactionFactory', 'analyticsEngineService', '$q', function(transactionFactory, analyticsEngineService, $q) {
      this.getSpendingAnalytics = function(userId, dateRange, category) {
        const startDate = dateRange ? dateRange.startDate : null;
        const endDate = dateRange ? dateRange.endDate : null;
        return transactionFactory.getTransactions(userId, startDate, endDate)
          .then(transactions => {
            if (category) {
              transactions = transactions.filter(txn => txn.category === category);
            }
            return analyticsEngineService.calculateTrends(transactions)
              .then(trends => {
                const totalSpend = transactions.reduce((sum, txn) => sum + (txn.amount || 0), 0);
                const categoryBreakdown = this._calculateCategoryBreakdown(transactions);
                return {
                  userId: userId,
                  period: { startDate: startDate, endDate: endDate },
                  totalSpend: totalSpend,
                  categoryBreakdown: categoryBreakdown,
                  monthlyTrends: trends,
                  lastUpdated: new Date()
                };
              });
          });
      };
      this._calculateCategoryBreakdown = function(transactions) {
        const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        const breakdown = {};
        categories.forEach(cat => { breakdown[cat] = { amount: 0, count: 0 }; });
        transactions.forEach(txn => {
          const category = txn.category || 'Miscellaneous';
          if (!breakdown[category]) {
            breakdown[category] = { amount: 0, count: 0 };
          }
          breakdown[category].amount += txn.amount;
          breakdown[category].count += 1;
        });
        const totalAmount = Object.values(breakdown).reduce((sum, cat) => sum + cat.amount, 0);
        return Object.keys(breakdown).map(categoryName => ({
          categoryId: categoryName.toLowerCase().replace(/\s+/g, '-'),
          categoryName: categoryName,
          amount: breakdown[categoryName].amount,
          percentage: totalAmount > 0 ? (breakdown[categoryName].amount / totalAmount * 100).toFixed(2) : 0,
          transactionCount: breakdown[categoryName].count
        })).filter(cat => cat.amount > 0);
      };
    }]);
})();