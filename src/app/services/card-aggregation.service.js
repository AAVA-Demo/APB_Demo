(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardAggregationService', ['$http', '$q', function($http, $q) {
      var service = this;
      service.getCardSummary = function() {
        return $http.get('/api/cards/summary')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();