(function() {
  'use strict';
  angular.module('cardManagementModule').service('TransactionService', ['$http', '$q', function($http, $q) {
    this.getCardSpendSummary = (cardId) => {
      return $http.get('/api/transactions/summary', { params: { cardId } })
        .then(res => res.data)
        .catch(err => $q.reject(err));
    };
    this.getCardSpendTrends = (cardId) => {
      return $http.get('/api/transactions/trends', { params: { cardId } })
        .then(res => res.data)
        .catch(err => $q.reject(err));
    };
  }]);
})();