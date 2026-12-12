(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('transactionDataService', ['$http', '$q', function($http, $q) {
      var baseUrl = '/api';
      return {
        getTransactions: function(startDate, endDate) {
          var params = {};
          if (startDate) params.startDate = startDate;
          if (endDate) params.endDate = endDate;
          return $http.get(baseUrl + '/transactions', { params: params })
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching transactions:', error);
              return [];
            });
        }
      };
    }]);
})();