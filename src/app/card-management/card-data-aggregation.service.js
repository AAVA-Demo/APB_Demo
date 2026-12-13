(function() {
  'use strict';
  angular.module('creditCard.management')
    .service('CardDataAggregationService', ['$http', 'API_CONFIG', function($http, API_CONFIG) {
      this.fetchCardData = function(userId) {
        return $http.get(API_CONFIG.baseUrl + '/users/' + userId + '/cards', {
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          return response.data.cards || [];
        });
      };
    }]);
})();