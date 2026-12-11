(function() {
  'use strict';
  angular.module('analytics.module').factory('dashboardFactory', DashboardFactory);
  DashboardFactory.$inject = ['$http', '$q', 'authService'];
  function DashboardFactory($http, $q, authService) {
    return {
      getAggregatedData: getAggregatedData
    };
    function getAggregatedData() {
      var token = authService.getToken();
      return $http({
        method: 'GET',
        url: '/api/dashboard/aggregated',
        headers: {'Authorization': 'Bearer ' + token}
      }).then(function(response) {
        return response.data;
      }).catch(function(err) {
        return $q.reject(err);
      });
    }
  }
})();