(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .controller('SpendingAnalyticsController', ['$scope', 'SpendingDataService', 'AnalyticsProcessingService', 'CategoryMappingFactory', 'AuthService', function($scope, SpendingDataService, AnalyticsProcessingService, CategoryMappingFactory, AuthService) {
      var vm = this;
      vm.analyticsData = {};
      vm.chartData = {};
      vm.isLoading = true;
      function loadAnalytics() {
        var userId = AuthService.getUserId();
        var dateRange = { startDate: new Date(2024, 0, 1), endDate: new Date() };
        SpendingDataService.getSpendingAnalytics(userId, dateRange).then(function(data) {
          vm.analyticsData = data;
          vm.chartData = AnalyticsProcessingService.prepareChartData(data);
          vm.isLoading = false;
        }, function(error) {
          vm.isLoading = false;
          vm.error = 'Failed to load spending analytics';
        });
      }
      loadAnalytics();
    }]);
})();