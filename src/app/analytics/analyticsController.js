(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('AnalyticsController', ['analyticsService', '$scope', function(analyticsService, $scope) {
      var vm = this;
      vm.categoryData = [];
      vm.trendData = [];
      vm.loading = true;
      vm.error = null;
      analyticsService.getSpendingAnalytics().then(function(data) {
        vm.categoryData = data.categoryData;
        vm.trendData = data.trendData;
        vm.loading = false;
        $scope.$broadcast('analytics:dataLoaded', data);
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    }]);
})();