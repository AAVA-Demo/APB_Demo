(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', function($scope, AnalyticsService) {
      var vm = this;
      vm.analyticsData = {};
      vm.loading = true;
      vm.error = null;
      vm.timeRange = 'current';
      vm.categoryChartData = null;
      vm.trendChartData = null;
      
      function init() {
        loadAnalytics(vm.timeRange);
      }
      
      function loadAnalytics(timeRange) {
        vm.loading = true;
        AnalyticsService.getAnalyticsData(timeRange)
          .then(function(data) {
            vm.analyticsData = data;
            vm.categoryChartData = prepareCategoryChartData(data.categorySpends);
            vm.trendChartData = prepareTrendChartData(data.monthlyTrends);
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          });
      }
      
      function prepareCategoryChartData(categorySpends) {
        return {
          labels: categorySpends.map(function(cs) { return cs.category; }),
          data: categorySpends.map(function(cs) { return cs.amount; }),
          type: 'pie'
        };
      }
      
      function prepareTrendChartData(monthlyTrends) {
        return {
          labels: monthlyTrends.map(function(mt) { return mt.month; }),
          data: monthlyTrends.map(function(mt) { return mt.totalSpend; }),
          type: 'line'
        };
      }
      
      vm.changeTimeRange = function(range) {
        vm.timeRange = range;
        loadAnalytics(range);
      };
      
      init();
    }]);
})();