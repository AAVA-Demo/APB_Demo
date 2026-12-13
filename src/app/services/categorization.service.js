(function() {
  'use strict';
  angular.module('creditCardApp').service('CategorizationService', CategorizationService);
  function CategorizationService() {
    var categories = [
      { name: 'Food & Dining', color: '#FF6384' },
      { name: 'Fuel', color: '#36A2EB' },
      { name: 'Shopping', color: '#FFCE56' },
      { name: 'Travel', color: '#4BC0C0' },
      { name: 'Entertainment', color: '#9966FF' },
      { name: 'Utilities', color: '#FF9F40' },
      { name: 'Healthcare', color: '#FF6384' },
      { name: 'Education', color: '#C9CBCF' },
      { name: 'Miscellaneous', color: '#7CB342' }
    ];
    this.getCategories = function() {
      return categories;
    };
    this.getCategoryColors = function() {
      var colorMap = {};
      categories.forEach(function(cat) {
        colorMap[cat.name] = cat.color;
      });
      return colorMap;
    };
    this.getCategoryColor = function(categoryName) {
      var cat = categories.find(function(c) { return c.name === categoryName; });
      return cat ? cat.color : '#CCCCCC';
    };
  }
})();