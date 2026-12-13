(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategoryService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      const cache = $cacheFactory('categoryCache');
      const API_BASE = 'https://api.example.com';
      this.getCategories = function() {
        const cached = cache.get('categories');
        if (cached) return $q.resolve(cached);
        return $http.get(API_BASE + '/api/categories')
          .then(response => {
            cache.put('categories', response.data);
            return response.data;
          })
          .catch(() => {
            const categories = [
              { categoryId: 'cat-1', categoryName: 'Food & Dining', icon: 'utensils', color: '#e74c3c' },
              { categoryId: 'cat-2', categoryName: 'Fuel', icon: 'gas-pump', color: '#f39c12' },
              { categoryId: 'cat-3', categoryName: 'Shopping', icon: 'shopping-cart', color: '#9b59b6' },
              { categoryId: 'cat-4', categoryName: 'Travel', icon: 'plane', color: '#3498db' },
              { categoryId: 'cat-5', categoryName: 'Entertainment', icon: 'film', color: '#1abc9c' },
              { categoryId: 'cat-6', categoryName: 'Utilities', icon: 'bolt', color: '#34495e' },
              { categoryId: 'cat-7', categoryName: 'Healthcare', icon: 'heartbeat', color: '#e67e22' },
              { categoryId: 'cat-8', categoryName: 'Education', icon: 'graduation-cap', color: '#2ecc71' },
              { categoryId: 'cat-9', categoryName: 'Miscellaneous', icon: 'ellipsis-h', color: '#95a5a6' }
            ];
            cache.put('categories', categories);
            return categories;
          });
      };
    }]);
})();