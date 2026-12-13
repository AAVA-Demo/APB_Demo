(function() {
  'use strict';
  angular.module('dashboard.module')
    .factory('DashboardService', DashboardService);
  DashboardService.$inject = ['$http', '$q'];
  function DashboardService($http, $q) {
    var service = {
      getKPIs: getKPIs
    };
    return service;
    function getKPIs() {
      return $http.get('/api/dashboard/kpis')
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('API error:', error);
          return $q.reject(error);
        });
    }
  }
})();