(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['$scope', 'CategoryService', 'AnalyticsEngine', function($scope, CategoryService, AnalyticsEngine) {
      var vm = this;
      vm.categoryData = [];
      vm.trendData = [];
      vm.transactions = [];
      vm.loading = true;
      vm.error = null;
      vm.viewMode = 'category';
      vm.dateRange = {
        from: new Date(new Date().setMonth(new Date().getMonth() - 6)),
        to: new Date()
      };
      function loadAnalytics() {
        vm.loading = true;
        CategoryService.getTransactions(vm.dateRange)
          .then(function(transactions) {
            vm.transactions = transactions;
            vm.categoryData = AnalyticsEngine.aggregateByCategory(transactions);
            vm.trendData = AnalyticsEngine.calculateMonthlyTrends(transactions);
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(error) {
            vm.loading = false;
            vm.error = 'Failed to load analytics data';
            console.error('Analytics load error:', error);
          });
      }
      vm.switchView = function(mode) {
        vm.viewMode = mode;
      };
      vm.refresh = function() {
        loadAnalytics();
      };
      loadAnalytics();
    }]);
  AnalyticsController.$inject = ['$scope', 'CategoryService', 'AnalyticsEngine'];
})();