(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionDataFactory', TransactionDataFactory);
  TransactionDataFactory.$inject = ['$http', '$q'];
  function TransactionDataFactory($http, $q) {
    var service = {
      getAnalyticsData: getAnalyticsData
    };
    return service;
    function getAnalyticsData(dateRange) {
      var params = {
        start: dateRange.start,
        end: dateRange.end
      };
      return $http.get('/api/transactions/analytics', { params: params }).then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    }
  }
})();