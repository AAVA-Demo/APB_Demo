(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DashboardService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api/dashboard';
      this.getKPIs = function(userId) {
        return $http.get(API_BASE + '/kpis', { params: { userId: userId } })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching KPIs:', error);
            return $q.reject(error);
          });
      };
    }]);
  DashboardService.$inject = ['$http', '$q'];
})();