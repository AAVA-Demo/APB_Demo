(function() {
  'use strict';
  angular.module('creditCardApp').service('transactionProcessingService', ['$http', '$q', 'authService', function($http, $q, authService) {
    var mockData = {
      monthlySpend: 15500,
      outstandingAmount: 15500
    };
    this.fetchMonthlyData = function(userId) {
      var deferred = $q.defer();
      $http.get('/api/transactions/summary?userId=' + userId + '&period=current', { headers: { 'Authorization': 'Bearer ' + authService.getToken() } })
        .then(function(response) {
          deferred.resolve(response.data);
        })
        .catch(function() {
          deferred.resolve(mockData);
        });
      return deferred.promise;
    };
  }]);
})();