(function() {
  'use strict';
  angular.module('creditCardApp').factory('CategorizationFactory', ['$http', '$q', function($http, $q) {
    return {
      getCategorizedTransactions: function(userId, dateRange) {
        return $q.resolve([]);
      },
      getCategoryMapping: function() {
        return $q.resolve([
          { categoryId: 'food', categoryName: 'Food & Dining' },
          { categoryId: 'fuel', categoryName: 'Fuel' },
          { categoryId: 'shopping', categoryName: 'Shopping' },
          { categoryId: 'travel', categoryName: 'Travel' },
          { categoryId: 'entertainment', categoryName: 'Entertainment' },
          { categoryId: 'utilities', categoryName: 'Utilities' },
          { categoryId: 'healthcare', categoryName: 'Healthcare' },
          { categoryId: 'education', categoryName: 'Education' },
          { categoryId: 'misc', categoryName: 'Miscellaneous' }
        ]);
      }
    };
  }]);
})();