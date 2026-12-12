(function() {
  'use strict';
  angular.module('creditCardApp.spendingAnalytics')
    .service('TransactionDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const self = this;
      self.fetchTransactions = function(months) {
        return $http.get(API_CONFIG.baseUrl + '/transactions', {
          params: { months: months || 12 }
        })
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          return $q.reject('Failed to fetch transactions: ' + (error.data ? error.data.message : 'Unknown error'));
        });
      };
    }]);
})();