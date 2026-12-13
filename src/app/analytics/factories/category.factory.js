(function() {
  'use strict';
  angular.module('app.analytics').factory('CategoryFactory', [function() {
    var categories = [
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
    var categoryColors = {
      'Food & Dining': '#e74c3c',
      'Fuel': '#3498db',
      'Shopping': '#9b59b6',
      'Travel': '#1abc9c',
      'Entertainment': '#f39c12',
      'Utilities': '#34495e',
      'Healthcare': '#e67e22',
      'Education': '#2ecc71',
      'Miscellaneous': '#95a5a6'
    };
    return {
      getCategoryDefinitions: function() {
        return categories;
      },
      getCategoryColor: function(category) {
        return categoryColors[category] || '#95a5a6';
      },
      getAllColors: function() {
        return categoryColors;
      }
    };
  }]);
})();