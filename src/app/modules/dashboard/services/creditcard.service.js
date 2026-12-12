(function() {
  'use strict';
  angular.module('app.dashboard')
    .service('CreditCardService', ['$http', 'API_ENDPOINTS', 'AuthService', function($http, API_ENDPOINTS, AuthService) {
      const self = this;
      self.getAllCards = function() {
        return $http.get(API_ENDPOINTS.CREDIT_CARDS, {
          headers: { 'Authorization': 'Bearer ' + AuthService.getAuthToken() }
        })
        .then(function(response) {
          return response.data || [];
        })
        .catch(function(error) {
          console.error('Failed to fetch credit cards:', error);
          return [];
        });
      };
    }]);
})();