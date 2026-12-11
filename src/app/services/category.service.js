angular.module('creditCardApp').factory('categoryService', ['$http', '$q', function($http, $q) {
  var service = {
    getCategoryMappings: function() {
      var deferred = $q.defer();
      $http.get('/api/categories').then(function(response) {
        deferred.resolve(response.data);
      }, function(error) {
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        deferred.resolve(categories);
      });
      return deferred.promise;
    }
  };
  return service;
}]);