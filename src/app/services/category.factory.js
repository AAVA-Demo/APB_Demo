(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CategoryFactory', [function() {
      var categories = [
        {name: 'Food & Dining', color: '#3498db'},
        {name: 'Fuel', color: '#e74c3c'},
        {name: 'Shopping', color: '#2ecc71'},
        {name: 'Travel', color: '#f39c12'},
        {name: 'Entertainment', color: '#9b59b6'},
        {name: 'Utilities', color: '#1abc9c'},
        {name: 'Healthcare', color: '#e67e22'},
        {name: 'Education', color: '#34495e'},
        {name: 'Miscellaneous', color: '#95a5a6'}
      ];
      return {
        getCategories: function() {
          return categories;
        },
        getCategoryColor: function(categoryName) {
          var cat = categories.find(function(c) { return c.name === categoryName; });
          return cat ? cat.color : '#95a5a6';
        }
      };
    }]);
})();