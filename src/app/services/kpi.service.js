(function() {
  'use strict';
  angular.module('creditCardApp').factory('KPIService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
    const baseUrl = API_CONFIG.baseUrl;
    return {
      getKPIs: function() {
        const deferred = $q.defer();
        $http.get(baseUrl + API_CONFIG.endpoints.kpis).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      }
    };
  }]);
})();