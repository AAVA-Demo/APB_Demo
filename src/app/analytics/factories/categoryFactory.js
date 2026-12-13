(function() {
  'use strict';
  angular.module('analyticsModule')
    .factory('CategoryFactory', [function() {
      var categories = [
        { name: 'Food & Dining', color: '#FF6384', icon: 'glyphicon-cutlery' },
        { name: 'Fuel', color: '#36A2EB', icon: 'glyphicon-oil' },
        { name: 'Shopping', color: '#FFCE56', icon: 'glyphicon-shopping-cart' },
        { name: 'Travel', color: '#4BC0C0', icon: 'glyphicon-plane' },
        { name: 'Entertainment', color: '#9966FF', icon: 'glyphicon-film' },
        { name: 'Utilities', color: '#FF9F40', icon: 'glyphicon-flash' },
        { name: 'Healthcare', color: '#FF6384', icon: 'glyphicon-heart' },
        { name: 'Education', color: '#C9CBCF', icon: 'glyphicon-education' },
        { name: 'Miscellaneous', color: '#4BC0C0', icon: 'glyphicon-list' }
      ];
      return {
        getCategories: function() {
          return categories;
        },
        getCategoryColors: function() {
          return categories.map(function(c) { return c.color; });
        },
        getCategoryByName: function(name) {
          return categories.find(function(c) { return c.name === name; });
        }
      };
    }]);
})();