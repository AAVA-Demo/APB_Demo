(function() {
  'use strict';
  angular.module('transactions.module').service('TransactionDataService', ['$http', '$q', function($http, $q) {
    var self = this;
    self.fetchTransactions = function(userId, pageNumber, pageSize, filterCriteria) {
      var deferred = $q.defer();
      var url = '/api/transactions?userId=' + userId + '&page=' + pageNumber + '&size=' + pageSize;
      if (filterCriteria && filterCriteria.cardId) {
        url += '&cardId=' + filterCriteria.cardId;
      }
      if (filterCriteria && filterCriteria.startDate) {
        url += '&startDate=' + filterCriteria.startDate.toISOString();
      }
      if (filterCriteria && filterCriteria.endDate) {
        url += '&endDate=' + filterCriteria.endDate.toISOString();
      }
      if (filterCriteria && filterCriteria.transactionType) {
        url += '&transactionType=' + filterCriteria.transactionType;
      }
      if (filterCriteria && filterCriteria.status) {
        url += '&status=' + filterCriteria.status;
      }
      $http.get(url)
        .then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
      return deferred.promise;
    };
  }]);
})();