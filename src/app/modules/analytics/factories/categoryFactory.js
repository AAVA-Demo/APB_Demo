(function() {
  'use strict';
  angular.module('analytics.module')
    .factory('categoryFactory', [function() {
      const categories = [
        { categoryId: 'cat-001', categoryName: 'Food & Dining', icon: 'glyphicon-cutlery', color: '#3498db' },
        { categoryId: 'cat-002', categoryName: 'Fuel', icon: 'glyphicon-oil', color: '#e74c3c' },
        { categoryId: 'cat-003', categoryName: 'Shopping', icon: 'glyphicon-shopping-cart', color: '#9b59b6' },
        { categoryId: 'cat-004', categoryName: 'Travel', icon: 'glyphicon-plane', color: '#1abc9c' },
        { categoryId: 'cat-005', categoryName: 'Entertainment', icon: 'glyphicon-film', color: '#f39c12' },
        { categoryId: 'cat-006', categoryName: 'Utilities', icon: 'glyphicon-flash', color: '#34495e' },
        { categoryId: 'cat-007', categoryName: 'Healthcare', icon: 'glyphicon-heart', color: '#e67e22' },
        { categoryId: 'cat-008', categoryName: 'Education', icon: 'glyphicon-education', color: '#16a085' },
        { categoryId: 'cat-009', categoryName: 'Miscellaneous', icon: 'glyphicon-tag', color: '#95a5a6' }
      ];
      return {
        enrichWithCategories: (transactions) => {
          return transactions.map(t => {
            const cat = categories.find(c => c.categoryName === t.category) || categories[8];
            return Object.assign({}, t, { categoryMeta: cat });
          });
        },
        getCategories: () => categories
      };
    }]);
})();