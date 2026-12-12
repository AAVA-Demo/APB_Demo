(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['$http', '$q', 'apiEndpoints', function($http, $q, apiEndpoints) {
      this.getTransactions = function(startDate, endDate) {
        const params = {};
        if (startDate) params.from = startDate;
        if (endDate) params.to = endDate;
        return $http.get(apiEndpoints.transactions, { params: params })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching transactions:', error);
            return $q.reject(error);
          });
      };
    }]);
})();