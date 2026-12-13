(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('AnalyticsController', ['$scope', 'AnalyticsDataService', 'CategoryFactory', 'AuthService', function($scope, AnalyticsDataService, CategoryFactory, AuthService) {
      var vm = this;
      vm.analyticsData = {};
      vm.categoryChartData = {};
      vm.trendChartData = {};
      vm.isLoading = true;
      function loadAnalytics() {
        var userId = AuthService.getUserId();
        AnalyticsDataService.getAnalytics(userId, '12months').then(function(data) {
          vm.analyticsData = data;
          vm.categoryChartData = {
            labels: data.categoryWiseSpend.map(function(c) { return c.category; }),
            data: data.categoryWiseSpend.map(function(c) { return c.amount; }),
            colors: CategoryFactory.getCategoryColors()
          };
          vm.trendChartData = {
            labels: data.monthlyTrends.map(function(m) { return m.month; }),
            data: data.monthlyTrends.map(function(m) { return m.totalSpend; })
          };
          vm.isLoading = false;
        }, function(error) {
          vm.isLoading = false;
          vm.error = 'Failed to load analytics';
        });
      }
      loadAnalytics();
    }]);
})();