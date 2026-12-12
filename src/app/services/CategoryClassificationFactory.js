(function() {
  'use strict';
  angular.module('creditCardApp').factory('CategoryClassificationFactory', [function() {
    var categoryMap = {
      'restaurant': 'Food & Dining',
      'grocery': 'Food & Dining',
      'gas': 'Fuel',
      'fuel': 'Fuel',
      'retail': 'Shopping',
      'shopping': 'Shopping',
      'airline': 'Travel',
      'hotel': 'Travel',
      'movie': 'Entertainment',
      'entertainment': 'Entertainment',
      'utility': 'Utilities',
      'electric': 'Utilities',
      'hospital': 'Healthcare',
      'pharmacy': 'Healthcare',
      'school': 'Education',
      'university': 'Education'
    };
    var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    return {
      classifyTransactions: function(transactions) {
        return transactions.map(function(txn) {
          if (!txn.category) {
            var merchant = (txn.merchantName || '').toLowerCase();
            txn.category = 'Miscellaneous';
            for (var key in categoryMap) {
              if (merchant.indexOf(key) !== -1) {
                txn.category = categoryMap[key];
                break;
              }
            }
          }
          return txn;
        });
      },
      getCategories: function() {
        return categories;
      },
      aggregateByCategory: function(transactions) {
        var totals = {};
        categories.forEach(function(cat) {
          totals[cat] = { category: cat, totalSpend: 0, transactionCount: 0, percentageOfTotal: 0 };
        });
        var grandTotal = 0;
        transactions.forEach(function(txn) {
          var cat = txn.category || 'Miscellaneous';
          if (totals[cat]) {
            totals[cat].totalSpend += txn.amount;
            totals[cat].transactionCount++;
            grandTotal += txn.amount;
          }
        });
        Object.keys(totals).forEach(function(cat) {
          totals[cat].percentageOfTotal = grandTotal > 0 ? (totals[cat].totalSpend / grandTotal * 100).toFixed(2) : 0;
        });
        return Object.keys(totals).map(function(key) { return totals[key]; });
      }
    };
  }]);
})();