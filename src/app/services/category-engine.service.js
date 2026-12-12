(function() {
  'use strict';
  angular.module('creditCardApp').service('CategoryEngine', [function() {
    const CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    const merchantPatterns = {
      'Food & Dining': /restaurant|cafe|food|dining|pizza|burger|starbucks/i,
      'Fuel': /gas|fuel|petrol|shell|bp|exxon/i,
      'Shopping': /amazon|walmart|target|mall|store|shop/i,
      'Travel': /airline|hotel|uber|lyft|travel|booking/i,
      'Entertainment': /movie|cinema|netflix|spotify|game|concert/i,
      'Utilities': /electric|water|internet|phone|utility|bill/i,
      'Healthcare': /hospital|pharmacy|doctor|medical|health/i,
      'Education': /school|university|college|course|tuition/i
    };
    this.categorize = function(transactions) {
      const categoryMap = {};
      CATEGORIES.forEach(cat => {
        categoryMap[cat] = { category: cat, totalAmount: 0, transactionCount: 0, percentage: 0 };
      });
      transactions.forEach(txn => {
        let category = txn.category || 'Miscellaneous';
        if (!categoryMap[category]) {
          category = 'Miscellaneous';
          for (const [cat, pattern] of Object.entries(merchantPatterns)) {
            if (pattern.test(txn.merchant)) {
              category = cat;
              break;
            }
          }
        }
        categoryMap[category].totalAmount += txn.amount;
        categoryMap[category].transactionCount += 1;
      });
      const totalAmount = Object.values(categoryMap).reduce((sum, cat) => sum + cat.totalAmount, 0);
      Object.values(categoryMap).forEach(cat => {
        cat.percentage = totalAmount > 0 ? ((cat.totalAmount / totalAmount) * 100).toFixed(2) : 0;
      });
      return Object.values(categoryMap).filter(cat => cat.transactionCount > 0);
    };
  }]);
})();