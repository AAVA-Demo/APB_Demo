(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KpiAggregationService', ['$http', '$q', function($http, $q) {
      var service = this;
      var API_BASE = '/api';
      service.getKpiData = function() {
        var deferred = $q.defer();
        $http.get(API_BASE + '/kpi/summary')
          .then(function(response) {
            var data = response.data;
            data.lastUpdated = new Date();
            deferred.resolve(data);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
    }]);
})();