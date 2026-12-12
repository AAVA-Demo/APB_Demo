angular.module('creditCardApp')
  .factory('CategoryMapperFactory', [function() {
    const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    return {
      mapToCategories: function(transactions) {
        const categoryMap = {};
        categories.forEach(cat => categoryMap[cat] = {categoryName: cat, totalAmount: 0, transactionCount: 0, percentage: 0});
        transactions.forEach(txn => {
          const cat = txn.category || 'Miscellaneous';
          if (categoryMap[cat]) {
            categoryMap[cat].totalAmount += txn.amount || 0;
            categoryMap[cat].transactionCount += 1;
          }
        });
        const total = Object.values(categoryMap).reduce((sum, c) => sum + c.totalAmount, 0);
        Object.values(categoryMap).forEach(c => c.percentage = total > 0 ? Math.round((c.totalAmount / total) * 100) : 0);
        return Object.values(categoryMap);
      }
    };
  }]);