(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('TransactionAnalyticsController', ['TransactionDataService', 'AnalyticsService', 'AuthService', '$scope', function(TransactionDataService, AnalyticsService, AuthService, $scope) {
      var vm = this;
      vm.categoryInsights = [];
      vm.monthlyTrends = [];
      vm.transactions = [];
      vm.filteredTransactions = [];
      vm.selectedCategory = '';
      vm.loading = true;
      vm.error = null;
      vm.filterByCategory = function(category) {
        vm.selectedCategory = category;
        if (category) {
          vm.filteredTransactions = vm.transactions.filter(function(t) {
            return t.category === category;
          });
        } else {
          vm.filteredTransactions = vm.transactions;
        }
      };
      function loadAnalytics() {
        var userId = AuthService.getUserId();
        TransactionDataService.getTransactions(userId)
          .then(function(transactions) {
            vm.transactions = transactions;
            vm.filteredTransactions = transactions;
            var analytics = AnalyticsService.aggregateInsights(transactions);
            vm.categoryInsights = analytics.categoryInsights;
            vm.monthlyTrends = analytics.monthlyTrends;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          });
      }
      loadAnalytics();
    }]);
})();