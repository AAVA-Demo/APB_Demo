(function() {
  'use strict';
  angular.module('creditCardApp').service('CategorizationService', ['$http', function($http) {
    const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    this.getCategories = function() {
      return categories;
    };
    this.validateCategory = function(category) {
      return categories.indexOf(category) !== -1;
    };
  }]);
  CategorizationService.$inject = ['$http'];
})();