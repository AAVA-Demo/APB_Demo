(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategoryService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      var self = this;
      self.getCategories = function() {
        var deferred = $q.defer();
        var mockCategories = [
          {categoryId: 'cat1', categoryName: 'Food & Dining', icon: 'glyphicon-cutlery', color: '#FF6384'},
          {categoryId: 'cat2', categoryName: 'Fuel', icon: 'glyphicon-oil', color: '#36A2EB'},
          {categoryId: 'cat3', categoryName: 'Shopping', icon: 'glyphicon-shopping-cart', color: '#FFCE56'},
          {categoryId: 'cat4', categoryName: 'Travel', icon: 'glyphicon-plane', color: '#4BC0C0'},
          {categoryId: 'cat5', categoryName: 'Entertainment', icon: 'glyphicon-film', color: '#9966FF'},
          {categoryId: 'cat6', categoryName: 'Utilities', icon: 'glyphicon-flash', color: '#FF9F40'},
          {categoryId: 'cat7', categoryName: 'Healthcare', icon: 'glyphicon-heart', color: '#FF6384'},
          {categoryId: 'cat8', categoryName: 'Education', icon: 'glyphicon-education', color: '#C9CBCF'},
          {categoryId: 'cat9', categoryName: 'Miscellaneous', icon: 'glyphicon-tag', color: '#4BC0C0'}
        ];
        deferred.resolve(mockCategories);
        return deferred.promise;
      };
    }]);
})();