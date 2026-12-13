(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('analyticsController', ['$scope', 'transactionDataFactory', 'analyticsEngineService', function($scope, transactionDataFactory, analyticsEngineService) {
      var vm = this;
      vm.analytics = null;
      vm.loading = true;
      vm.error = null;
      vm.categoryChartData = null;
      vm.trendChartData = null;
      function loadAnalytics() {
        vm.loading = true;
        transactionDataFactory.fetchTransactions()
          .then(function(transactions) {
            vm.analytics = analyticsEngineService.processAnalytics(transactions);
            vm.categoryChartData = {
              labels: vm.analytics.categorySpending.map(function(c) { return c.category; }),
              data: vm.analytics.categorySpending.map(function(c) { return c.totalAmount; })
            };
            vm.trendChartData = {
              labels: vm.analytics.monthlyTrends.map(function(m) { return m.month + ' ' + m.year; }),
              data: vm.analytics.monthlyTrends.map(function(m) { return m.totalSpend; })
            };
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