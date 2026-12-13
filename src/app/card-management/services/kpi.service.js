(function() {
  'use strict';
  angular.module('creditCard.management')
    .service('KPIService', ['$http', '$q', function($http, $q) {
      const BASE_URL = '/api';
      this.getCardKPIs = function(cardId) {
        return $http.get(BASE_URL + '/kpis/card/' + cardId)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      this.getAggregatedKPIs = function() {
        return $http.get(BASE_URL + '/kpis/aggregated')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();