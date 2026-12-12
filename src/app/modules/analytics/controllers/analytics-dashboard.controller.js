(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .controller('AnalyticsDashboardController', ['$scope', 'AnalyticsEngineFactory', function($scope, AnalyticsEngineFactory) {
      var vm = this;
      vm.dateRange = { start: null, end: null };
      vm.updateCharts = function() {
        if ($scope.$parent.vm && $scope.$parent.vm.originalAnalytics) {
          $scope.$parent.vm.analytics = AnalyticsEngineFactory.filterData($scope.$parent.vm.originalAnalytics, { dateRange: vm.dateRange });
        }
      };
    }]);
})();