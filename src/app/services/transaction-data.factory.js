(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionDataFactory', ['$http', '$q', TransactionDataFactory]);
  function TransactionDataFactory($http, $q) {
    var apiBase = '/api/transactions';
    return {
      getTransactions: function(userId, dateRange) {
        var deferred = $q.defer();
        var url = apiBase + '?userId=' + userId;
        if (dateRange && dateRange.from && dateRange.to) {
          url += '&from=' + dateRange.from + '&to=' + dateRange.to;
        }
        $http.get(url).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      }
    };
  }
})();