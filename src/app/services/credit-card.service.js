(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      self.getKPIs = function() {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.kpis)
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