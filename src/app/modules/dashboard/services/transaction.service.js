(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').factory('TransactionService', ['$http', '$q', function($http, $q) {
    return {
      getMonthlyTransactions: function() {
        var deferred = $q.defer();
        $http.get('/api/transactions/monthly').then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          var mockData = {
            monthlySpend: 8750,
            outstanding: 17500
          };
          deferred.resolve(mockData);
        });
        return deferred.promise;
      }
    };
  }]);
})();