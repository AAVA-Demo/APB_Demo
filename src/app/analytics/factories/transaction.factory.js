(function() {
  'use strict';
  angular.module('creditCardApp.analytics').factory('TransactionFactory', ['$http', '$q', function($http, $q) {
    var cache = {};
    return {
      getTransactions: function(dateRange) {
        var cacheKey = dateRange.startDate + '_' + dateRange.endDate;
        if (cache[cacheKey]) {
          return $q.resolve(cache[cacheKey]);
        }
        var params = {
          startDate: dateRange.startDate,
          endDate: dateRange.endDate
        };
        return $http.get('/api/transactions', { params: params }).then(function(response) {
          cache[cacheKey] = response.data;
          return response.data;
        }).catch(function(error) {
          return $q.reject(error);
        });
      }
    };
  }]);
})();