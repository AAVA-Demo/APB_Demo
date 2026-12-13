(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AnalyticsApiService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api/analytics';
      return {
        getSpendingAnalytics: function(dateRange) {
          const deferred = $q.defer();
          let url = API_BASE + '/spending';
          if (dateRange && dateRange.from && dateRange.to) {
            url += '?from=' + dateRange.from + '&to=' + dateRange.to;
          }
          $http.get(url)
            .then(function(response) {
              deferred.resolve(response.data);
            })
            .catch(function(error) {
              deferred.reject(error);
            });
          return deferred.promise;
        }
      };
    }]);
})();