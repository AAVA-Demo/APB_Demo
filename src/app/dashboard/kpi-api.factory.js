(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .factory('KpiApiFactory', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api';
      return {
        fetchKPIs: function() {
          return $http.get(API_BASE + '/dashboard/kpis')
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              return $q.reject(error);
            });
        }
      };
    }]);
})();