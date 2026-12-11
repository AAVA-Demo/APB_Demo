(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataService', ['$http', 'API_CONFIG', function($http, API_CONFIG) {
      return {
        getTransactions: function(params) {
          var config = {
            params: params || {}
          };
          return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions, config)
            .then(function(response) {
              return response.data;
            });
        }
      };
    }]);
})();