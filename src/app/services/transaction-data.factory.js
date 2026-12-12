(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', '$q', 'API_CONFIG', TransactionDataFactory]);
  function TransactionDataFactory($http, $q, API_CONFIG) {
    var factory = {};
    factory.fetchTransactions = function(startDate, endDate) {
      var params = {
        start: startDate ? startDate.toISOString() : undefined,
        end: endDate ? endDate.toISOString() : undefined
      };
      return $http.get(API_CONFIG.baseUrl + '/transactions', {params: params, timeout: API_CONFIG.timeout})
        .then(function(response) {
          return response.data || [];
        })
        .catch(function(error) {
          console.error('Error fetching transactions:', error);
          return $q.reject(error);
        });
    };
    factory.fetchTransactionsByPeriod = function(months) {
      var endDate = new Date();
      var startDate = new Date();
      startDate.setMonth(startDate.getMonth() - months);
      return factory.fetchTransactions(startDate, endDate);
    };
    return factory;
  }
})();