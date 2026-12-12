(function() {
  'use strict';
  angular.module('analytics.module').controller('AnalyticsController', ['SpendingAnalyticsService', '$scope', '$filter', AnalyticsController]);
  function AnalyticsController(SpendingAnalyticsService, $scope, $filter) {
    var vm = this;
    vm.spendingData = [];
    vm.trendData = [];
    vm.loading = true;
    vm.error = null;
    vm.filter = {
      startDate: new Date(new Date().setMonth(new Date().getMonth() - 12)),
      endDate: new Date(),
      selectedCategories: [],
      cardId: null
    };
    vm.init = function() {
      vm.loading = true;
      SpendingAnalyticsService.getCategorySpending(vm.filter).then(function(categories) {
        vm.spendingData = categories;
        return SpendingAnalyticsService.getMonthlyTrends(vm.filter);
      }).then(function(trends) {
        vm.trendData = trends;
        vm.loading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
        $scope.$apply();
      });
    };
    vm.applyFilter = function() {
      vm.init();
    };
    vm.init();
  }
})();