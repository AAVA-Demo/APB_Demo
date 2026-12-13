(function() {
  'use strict';
  angular.module('analytics.module')
    .controller('AnalyticsController', AnalyticsController);
  AnalyticsController.$inject = ['$scope', '$q', 'AnalyticsService'];
  function AnalyticsController($scope, $q, AnalyticsService) {
    var vm = this;
    vm.monthlyTrends = [];
    vm.categoryBreakdown = [];
    vm.loading = true;
    vm.error = null;
    activate();
    function activate() {
      loadAnalyticsData();
    }
    function loadAnalyticsData() {
      vm.loading = true;
      vm.error = null;
      $q.all([
        AnalyticsService.getMonthlyTrends(),
        AnalyticsService.getCategoryBreakdown()
      ])
      .then(function(results) {
        vm.monthlyTrends = results[0].monthlyTrends;
        vm.categoryBreakdown = results[1].categoryBreakdown;
        vm.loading = false;
      })
      .catch(function(error) {
        vm.error = 'Failed to load analytics data. Please try again.';
        vm.loading = false;
        console.error('Analytics error:', error);
      });
    }
  }
})();