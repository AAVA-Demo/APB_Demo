(function() {
  'use strict';
  angular.module('creditCardApp').factory('categoryEngineFactory', [function() {
    const categories = [
      {name: 'Food & Dining', color: '#FF6384'},
      {name: 'Fuel', color: '#36A2EB'},
      {name: 'Shopping', color: '#FFCE56'},
      {name: 'Travel', color: '#4BC0C0'},
      {name: 'Entertainment', color: '#9966FF'},
      {name: 'Utilities', color: '#FF9F40'},
      {name: 'Healthcare', color: '#FF6384'},
      {name: 'Education', color: '#C9CBCF'},
      {name: 'Miscellaneous', color: '#4BC0C0'}
    ];
    return {
      categorizeTransactions: function(transactions) {
        return transactions.map(t => {
          const cat = categories.find(c => c.name === t.category);
          return Object.assign({}, t, {categoryColor: cat ? cat.color : '#CCCCCC'});
        });
      },
      getCategories: function() {
        return categories;
      },
      getCategoryColor: function(categoryName) {
        const cat = categories.find(c => c.name === categoryName);
        return cat ? cat.color : '#CCCCCC';
      }
    };
  }]);
})();