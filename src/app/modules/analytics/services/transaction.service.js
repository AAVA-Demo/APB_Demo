(function() {
  'use strict';
  angular.module('app.analytics')
    .factory('TransactionService', ['$http', '$q', function($http, $q) {
      return {
        getTransactions: function(startDate, endDate) {
          const params = {};
          if (startDate) params.startDate = startDate;
          if (endDate) params.endDate = endDate;
          return $http.get('/api/transactions', { params: params })
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching transactions:', error);
              return $q.reject(error);
            });
        }
      };
    }]);
})();