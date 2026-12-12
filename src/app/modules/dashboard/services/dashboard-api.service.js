(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('DashboardApiService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var cache = null;
      this.getKPIs = function() {
        if (cache) {
          return $q.resolve(cache);
        }
        return $http.get('/api/dashboard/kpis', {
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          cache = response.data;
          return cache;
        }).catch(function(error) {
          return $q.reject(error);
        });
      };
      this.clearCache = function() {
        cache = null;
      };
    }]);
})();