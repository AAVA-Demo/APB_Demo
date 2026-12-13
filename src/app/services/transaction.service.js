(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
    const baseUrl = API_CONFIG.baseUrl;
    return {
      getCategorySpending: function(month) {
        const deferred = $q.defer();
        const params = month ? { month: month } : {};
        $http.get(baseUrl + API_CONFIG.endpoints.categorySummary, { params: params }).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      },
      getMonthlyTrends: function() {
        const deferred = $q.defer();
        $http.get(baseUrl + API_CONFIG.endpoints.monthlyTrends).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      }
    };
  }]);
})();