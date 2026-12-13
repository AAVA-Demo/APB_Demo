(function() {
  'use strict';
  angular.module('analytics.module').service('TransactionApiService', ['$http', '$q', function($http, $q) {
    var self = this;
    self.fetchTransactions = function(userId, dateRange) {
      var deferred = $q.defer();
      var url = '/api/transactions?userId=' + userId;
      if (dateRange && dateRange.startDate) {
        url += '&startDate=' + dateRange.startDate.toISOString();
      }
      if (dateRange && dateRange.endDate) {
        url += '&endDate=' + dateRange.endDate.toISOString();
      }
      $http.get(url)
        .then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
      return deferred.promise;
    };
  }]);
})();