(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .controller('AnalyticsController', ['AnalyticsProcessingService', '$scope', '$filter', function(AnalyticsProcessingService, $scope, $filter) {
      var vm = this;
      vm.analyticsData = null;
      vm.loading = true;
      vm.error = null;
      vm.selectedCategory = null;
      vm.dateRange = {
        start: new Date(new Date().setMonth(new Date().getMonth() - 12)),
        end: new Date()
      };
      vm.init = function() {
        vm.loading = true;
        var startDate = $filter('date')(vm.dateRange.start, 'yyyy-MM-dd');
        var endDate = $filter('date')(vm.dateRange.end, 'yyyy-MM-dd');
        AnalyticsProcessingService.getSpendingInsights(startDate, endDate)
          .then(function(data) {
            vm.analyticsData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data.';
            vm.loading = false;
          });
      };
      vm.filterByCategory = function(category) {
        vm.selectedCategory = category;
      };
      vm.clearFilter = function() {
        vm.selectedCategory = null;
      };
      vm.init();
    }]);
})();