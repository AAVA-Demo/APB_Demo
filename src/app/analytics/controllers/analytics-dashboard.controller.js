(function() {
  'use strict';
  angular.module('creditCardApp.analytics').controller('AnalyticsDashboardController', ['$scope', 'SpendingAggregationService', 'CategoryService', function($scope, SpendingAggregationService, CategoryService) {
    const vm = this;
    vm.analyticsData = null;
    vm.loading = true;
    vm.error = null;
    vm.selectedCategory = null;
    const init = () => {
      loadAnalytics();
    };
    const loadAnalytics = () => {
      vm.loading = true;
      SpendingAggregationService.getSpendingAnalytics().then(data => {
        vm.analyticsData = data;
        vm.loading = false;
        $scope.$apply();
      }, error => {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    };
    vm.selectCategory = (category) => {
      vm.selectedCategory = category;
    };
    init();
  }]);
})();