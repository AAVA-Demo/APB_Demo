(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionService', TransactionService);
  TransactionService.$inject = ['$http', '$q'];
  function TransactionService($http, $q) {
    var vm = this;
    var API_BASE = '/api';
    vm.getRecentTransactions = function(period) {
      var params = {period: period || 'current_month'};
      return $http.get(API_BASE + '/transactions', {params: params})
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching transactions:', error);
          return $q.reject(error);
        });
    };
    vm.getTransactionsByCard = function(cardId) {
      return $http.get(API_BASE + '/transactions', {params: {cardId: cardId}})
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          return $q.reject(error);
        });
    };
  }
})();