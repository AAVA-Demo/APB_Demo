(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionDataFactory', TransactionDataFactory);
  TransactionDataFactory.$inject = ['$http', '$q'];
  function TransactionDataFactory($http, $q) {
    var API_BASE = '/api';
    return {
      getTransactions: function(filterCriteria) {
        var params = filterCriteria || {};
        if (!params.startDate) {
          var twelveMonthsAgo = new Date();
          twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12);
          params.startDate = twelveMonthsAgo.toISOString();
          params.endDate = new Date().toISOString();
        }
        return $http.get(API_BASE + '/transactions', {params: params})
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching transactions:', error);
            return $q.reject(error);
          });
      }
    };
  }
})();