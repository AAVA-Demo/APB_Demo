(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPIAggregationService', ['$http', '$q', 'apiEndpoints', function($http, $q, apiEndpoints) {
      this.getKPIs = function() {
        return $http.get(apiEndpoints.kpis)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching KPIs:', error);
            return $q.reject(error);
          });
      };
    }]);
})();