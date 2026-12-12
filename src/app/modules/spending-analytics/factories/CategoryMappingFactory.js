(function() {
  'use strict';
  angular.module('spendingAnalytics.module')
    .factory('CategoryMappingFactory', [CategoryMappingFactory]);
  function CategoryMappingFactory() {
    var categories = [
      { name: 'Food & Dining', color: '#FF6384', icon: 'utensils' },
      { name: 'Fuel', color: '#36A2EB', icon: 'gas-pump' },
      { name: 'Shopping', color: '#FFCE56', icon: 'shopping-cart' },
      { name: 'Travel', color: '#4BC0C0', icon: 'plane' },
      { name: 'Entertainment', color: '#9966FF', icon: 'film' },
      { name: 'Utilities', color: '#FF9F40', icon: 'bolt' },
      { name: 'Healthcare', color: '#FF6384', icon: 'heartbeat' },
      { name: 'Education', color: '#C9CBCF', icon: 'book' },
      { name: 'Miscellaneous', color: '#4D5360', icon: 'ellipsis-h' }
    ];
    var factory = {};
    factory.getCategoryMetadata = function(categoryName) {
      return categories.find(function(cat) {
        return cat.name === categoryName;
      }) || categories[categories.length - 1];
    };
    factory.getAllCategories = function() {
      return categories;
    };
    factory.aggregateByCategory = function(transactions) {
      var categoryMap = new Map();
      var total = 0;
      transactions.forEach(function(txn) {
        var category = txn.category || 'Miscellaneous';
        var amount = txn.amount || 0;
        total += amount;
        if (categoryMap.has(category)) {
          var existing = categoryMap.get(category);
          existing.totalAmount += amount;
          existing.transactionCount += 1;
        } else {
          categoryMap.set(category, {
            category: category,
            totalAmount: amount,
            transactionCount: 1,
            percentage: 0
          });
        }
      });
      var result = [];
      categoryMap.forEach(function(value) {
        value.percentage = total > 0 ? (value.totalAmount / total) * 100 : 0;
        result.push(value);
      });
      return result;
    };
    factory.aggregateByMonth = function(transactions) {
      var monthMap = new Map();
      transactions.forEach(function(txn) {
        var date = new Date(txn.date);
        var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
        if (!monthMap.has(monthKey)) {
          monthMap.set(monthKey, {
            month: monthKey,
            totalSpend: 0,
            categoryBreakdown: []
          });
        }
        var monthData = monthMap.get(monthKey);
        monthData.totalSpend += txn.amount || 0;
      });
      var result = [];
      monthMap.forEach(function(value) {
        result.push(value);
      });
      return result.sort(function(a, b) {
        return a.month.localeCompare(b.month);
      });
    };
    return factory;
  }
})();