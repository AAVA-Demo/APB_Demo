(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategoryService', ['$http', '$q', function($http, $q) {
      var categories = [
        'Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment',
        'Utilities', 'Healthcare', 'Education', 'Miscellaneous'
      ];
      this.getCategories = function() {
        return $http.get('/api/categories').then(function(response) {
          return response.data;
        }).catch(function() {
          return categories;
        });
      };
    }]);
})();