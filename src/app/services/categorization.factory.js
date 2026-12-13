angular.module('creditCardApp')
  .factory('CategorizationFactory', ['$http', 'API_BASE_URL', function($http, API_BASE_URL) {
    return {
      categorizeTransaction: function(transaction) {
        return $http.post(API_BASE_URL + '/api/categorize', transaction)
          .then(function(response) {
            return response.data.category;
          });
      },
      getCategories: function() {
        return ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      }
    };
  }]);