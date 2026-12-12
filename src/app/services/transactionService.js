(function() {
  'use strict';
  angular.module('creditCardApp').service('transactionService', ['$http', '$q', function($http, $q) {
    var API_BASE = '/api/transactions';
    this.fetchTransactionData = function() {
      return $http.get(API_BASE).then(function(response) {
        return response.data;
      }).catch(function(error) {
        console.error('Error fetching transaction data:', error);
        return $q.reject(error);
      });
    };
    this.fetchTransactions = function(dateRange) {
      var params = {};
      if (dateRange && dateRange.from) params.from = dateRange.from;
      if (dateRange && dateRange.to) params.to = dateRange.to;
      return $http.get(API_BASE, { params: params }).then(function(response) {
        return response.data;
      }).catch(function(error) {
        console.error('Error fetching transactions:', error);
        return $q.reject(error);
      });
    };
    this.fetchCardSpending = function(cardId) {
      return $http.get(API_BASE + '/card/' + cardId + '/spending').then(function(response) {
        return response.data;
      }).catch(function(error) {
        console.error('Error fetching card spending for ' + cardId + ':', error);
        return { cardId: cardId, monthlySpend: 0, categoryBreakdown: [] };
      });
    };
  }]);
})();