(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['$scope', '$filter', 'AnalyticsService', AnalyticsController]);
  function AnalyticsController($scope, $filter, AnalyticsService) {
    var vm = this;
    vm.categoryData = [];
    vm.trendData = [];
    vm.loading = false;
    vm.error = null;
    activate();
    function activate() {
      loadAnalytics();
    }
    function loadAnalytics() {
      vm.loading = true;
      vm.error = null;
      AnalyticsService.getSpendingAnalytics(12)
        .then(function(data) {
          vm.categoryData = data.categories;
          vm.trendData = data.trends;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
          console.error('Analytics load error:', error);
        });
    }
  }
})();