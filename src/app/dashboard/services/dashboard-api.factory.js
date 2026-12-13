(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .factory('DashboardApiFactory', DashboardApiFactory);
  DashboardApiFactory.$inject = ['$q', 'MockDataService'];
  function DashboardApiFactory($q, MockDataService) {
    return {
      fetchAllCards: function() {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(MockDataService.getCreditCards());
        }, 300);
        return deferred.promise;
      },
      fetchMonthlyTransactions: function() {
        var deferred = $q.defer();
        setTimeout(function() {
          var allTransactions = MockDataService.getTransactions();
          var currentMonth = new Date().getMonth();
          var currentYear = new Date().getFullYear();
          var monthlyTransactions = allTransactions.filter(function(txn) {
            var txnDate = new Date(txn.transactionDate);
            return txnDate.getMonth() === currentMonth && txnDate.getFullYear() === currentYear;
          });
          deferred.resolve(monthlyTransactions);
        }, 300);
        return deferred.promise;
      }
    };
  }
})();