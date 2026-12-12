(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('AnalyticsController', ['$scope', 'AnalyticsProcessingService', function($scope, AnalyticsProcessingService) {
      const vm = this;
      vm.categoryData = [];
      vm.trendData = [];
      vm.loading = true;
      vm.error = null;
      AnalyticsProcessingService.fetchAnalytics()
        .then(function(data) {
          vm.categoryData = data.categoryData;
          vm.trendData = data.trendData;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data';
          vm.loading = false;
        });
    }]);
})();