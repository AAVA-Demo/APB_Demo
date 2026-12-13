(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('TransactionProcessingService', ['$http', '$q', 'API_CONFIG', 'AuthService', function($http, $q, API_CONFIG, AuthService) {
      const self = this;
      self.getMonthlySpend = function() {
        const userId = AuthService.getCurrentUser().userId;
        return $http({
          method: 'GET',
          url: API_CONFIG.baseUrl + API_CONFIG.endpoints.monthlySpend,
          params: {userId: userId},
          headers: {'Authorization': 'Bearer ' + AuthService.getToken()},
          timeout: API_CONFIG.timeout
        })
        .then(function(response) {
          return response.data || {currentMonthSpend: 0, transactionCount: 0};
        })
        .catch(function(error) {
          console.error('TransactionProcessingService error:', error);
          return $q.reject(error);
        });
      };
    }]);
})();