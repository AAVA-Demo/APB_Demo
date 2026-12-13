(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .service('DashboardService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      self.getCreditCards = function() {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards, {
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching credit cards:', error);
          return $q.reject(error);
        });
      };
    }]);
})();