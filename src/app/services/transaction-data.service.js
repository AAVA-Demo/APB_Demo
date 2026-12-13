(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['$http', 'API_CONFIG', function($http, API_CONFIG) {
      this.getTransactions = function(userId, dateRange) {
        var params = {
          startDate: dateRange.startDate,
          endDate: dateRange.endDate
        };
        return $http.get(API_CONFIG.baseUrl + '/users/' + userId + '/transactions', {
          params: params,
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          return response.data;
        });
      };
    }]);
})();