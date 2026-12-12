(function() {
  'use strict';
  angular.module('app.analytics')
    .service('TransactionService', ['$http', 'API_ENDPOINTS', 'AuthService', function($http, API_ENDPOINTS, AuthService) {
      const self = this;
      self.getTransactions = function(cardId, dateRange) {
        let url = API_ENDPOINTS.TRANSACTIONS + '?';
        if (cardId) {
          url += 'cardId=' + cardId + '&';
        }
        if (dateRange && dateRange.startDate) {
          url += 'startDate=' + dateRange.startDate.toISOString() + '&';
        }
        if (dateRange && dateRange.endDate) {
          url += 'endDate=' + dateRange.endDate.toISOString();
        }
        return $http.get(url, {
          headers: { 'Authorization': 'Bearer ' + AuthService.getAuthToken() }
        })
        .then(function(response) {
          return response.data || [];
        })
        .catch(function(error) {
          console.error('Failed to fetch transactions:', error);
          return [];
        });
      };
    }]);
})();