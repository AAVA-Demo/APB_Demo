(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('KPIService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      self.getKPIs = function() {
        var deferred = $q.defer();
        $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.kpis, {
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          console.error('KPI fetch error:', error);
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();