(function() {
  'use strict';
  angular.module('creditCardApp').service('categoryService', ['$http', '$q', function($http, $q) {
    var API_BASE = '/api/categories';
    var cachedCategories = null;
    this.fetchCategories = function() {
      if (cachedCategories) {
        return $q.resolve(cachedCategories);
      }
      return $http.get(API_BASE).then(function(response) {
        cachedCategories = response.data;
        return cachedCategories;
      }).catch(function(error) {
        console.error('Error fetching categories:', error);
        cachedCategories = [
          { categoryId: '1', categoryName: 'Food & Dining', iconClass: 'glyphicon-cutlery' },
          { categoryId: '2', categoryName: 'Fuel', iconClass: 'glyphicon-oil' },
          { categoryId: '3', categoryName: 'Shopping', iconClass: 'glyphicon-shopping-cart' },
          { categoryId: '4', categoryName: 'Travel', iconClass: 'glyphicon-plane' },
          { categoryId: '5', categoryName: 'Entertainment', iconClass: 'glyphicon-film' },
          { categoryId: '6', categoryName: 'Utilities', iconClass: 'glyphicon-flash' },
          { categoryId: '7', categoryName: 'Healthcare', iconClass: 'glyphicon-heart' },
          { categoryId: '8', categoryName: 'Education', iconClass: 'glyphicon-book' },
          { categoryId: '9', categoryName: 'Miscellaneous', iconClass: 'glyphicon-list' }
        ];
        return cachedCategories;
      });
    };
  }]);
})();