(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('ApiGatewayService', ['$http', '$q', function($http, $q) {
      var self = this;
      var baseUrl = '/api';
      self.getKpiData = function() {
        return $http.get(baseUrl + '/dashboard/kpis')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();