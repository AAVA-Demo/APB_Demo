(function() {
  'use strict';
  angular.module('analytics.module').controller('analyticsController', AnalyticsController);
  AnalyticsController.$inject = ['analyticsService', '$scope', '$filter'];
  function AnalyticsController(analyticsService, $scope, $filter) {
    var vm = this;
    vm.analyticsData = null;
    vm.loading = false;
    vm.error = null;
    vm.selectedCategory = null;
    vm.dateRange = {from: null, to: null};
    vm.filterByCategory = filterByCategory;
    vm.loadAnalytics = loadAnalytics;
    init();
    function init() {
      var today = new Date();
      var twelveMonthsAgo = new Date();
      twelveMonthsAgo.setMonth(today.getMonth() - 12);
      vm.dateRange.from = twelveMonthsAgo.toISOString().split('T')[0];
      vm.dateRange.to = today.toISOString().split('T')[0];
      loadAnalytics();
    }
    function loadAnalytics() {
      vm.loading = true;
      vm.error = null;
      analyticsService.getSpendingAnalytics(vm.dateRange).then(function(data) {
        vm.analyticsData = data;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    }
    function filterByCategory(category) {
      vm.selectedCategory = category;
      vm.loading = true;
      analyticsService.getFilteredAnalytics(category).then(function(data) {
        vm.analyticsData = data;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to filter analytics';
        vm.loading = false;
      });
    }
  }
})();