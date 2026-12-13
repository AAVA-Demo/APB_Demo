(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategoryService', ['$http', function($http) {
      var self = this;
      self.categories = [
        'Food & Dining',
        'Fuel',
        'Shopping',
        'Travel',
        'Entertainment',
        'Utilities',
        'Healthcare',
        'Education',
        'Miscellaneous'
      ];
      self.getCategoryColor = function(category) {
        var colors = {
          'Food & Dining': '#e74c3c',
          'Fuel': '#f39c12',
          'Shopping': '#9b59b6',
          'Travel': '#3498db',
          'Entertainment': '#1abc9c',
          'Utilities': '#34495e',
          'Healthcare': '#e67e22',
          'Education': '#2ecc71',
          'Miscellaneous': '#95a5a6'
        };
        return colors[category] || '#95a5a6';
      };
      self.getCategories = function() {
        return self.categories;
      };
    }]);
})();