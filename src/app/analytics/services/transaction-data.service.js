(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .service('TransactionDataService', ['$http', '$q', 'API_CONFIG', 'AuthService', function($http, $q, API_CONFIG, AuthService) {
      const self = this;
      self.fetchTransactions = function(dateRange) {
        const token = AuthService.getAuthToken();
        const params = {
          startDate: dateRange.start.toISOString(),
          endDate: dateRange.end.toISOString()
        };
        const config = {
          headers: {
            'Authorization': 'Bearer ' + token
          },
          params: params,
          timeout: API_CONFIG.timeout
        };
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions, config)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();