(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', 'DashboardService', function($scope, AnalyticsService, DashboardService) {
      const vm = this;
      vm.categoryData = [];
      vm.monthlyTrends = [];
      vm.loading = true;
      vm.error = null;
      vm.filters = {
        cardId: '',
        startDate: new Date(new Date().setMonth(new Date().getMonth() - 6)).toISOString().split('T')[0],
        endDate: new Date().toISOString().split('T')[0]
      };
      function loadAnalytics() {
        vm.loading = true;
        AnalyticsService.getCategorySpending(vm.filters)
          .then(function(categoryData) {
            vm.categoryData = categoryData;
            return AnalyticsService.getMonthlyTrends(vm.filters);
          })
          .then(function(trends) {
            vm.monthlyTrends = trends;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
          });
      }
      vm.applyFilters = function() {
        loadAnalytics();
      };
      loadAnalytics();
    }]);
})();