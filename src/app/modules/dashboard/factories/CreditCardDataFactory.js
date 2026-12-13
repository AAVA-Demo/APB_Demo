(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .factory('CreditCardDataFactory', ['$http', '$q', 'API_CONFIG', 'AuthService', function($http, $q, API_CONFIG, AuthService) {
      const factory = {};
      factory.fetchAllCards = function() {
        const userId = AuthService.getCurrentUser().userId;
        return $http({
          method: 'GET',
          url: API_CONFIG.baseUrl + API_CONFIG.endpoints.cards,
          params: {userId: userId},
          headers: {'Authorization': 'Bearer ' + AuthService.getToken()},
          timeout: API_CONFIG.timeout
        })
        .then(function(response) {
          return response.data || [];
        })
        .catch(function(error) {
          console.error('CreditCardDataFactory error:', error);
          return $q.reject(error);
        });
      };
      return factory;
    }]);
})();