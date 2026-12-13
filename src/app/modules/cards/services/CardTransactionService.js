(function() {
  'use strict';
  angular.module('cardManagement')
    .service('CardTransactionService', ['$http', '$q', 'API_CONFIG', 'AuthService', function($http, $q, API_CONFIG, AuthService) {
      const self = this;
      self.getCardSpending = function(cardId) {
        return $http({
          method: 'GET',
          url: API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '/' + cardId + '/spending',
          headers: {'Authorization': 'Bearer ' + AuthService.getToken()},
          timeout: API_CONFIG.timeout
        })
        .then(function(response) {
          return response.data || {monthlySpend: 0, transactionCount: 0, topCategory: 'N/A', utilizationRate: 0};
        })
        .catch(function(error) {
          console.error('CardTransactionService error:', error);
          return $q.reject(error);
        });
      };
    }]);
})();