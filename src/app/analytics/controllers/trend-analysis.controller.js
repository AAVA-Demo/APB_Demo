(function() {
  'use strict';
  angular.module('analyticsModule').controller('TrendAnalysisController', ['$scope', 'AnalyticsService', '$filter', function($scope, AnalyticsService, $filter) {
    var vm = this;
    vm.trendData = [];
    vm.loading = true;
    vm.months = 12;
    vm.chartData = null;
    function loadTrendData() {
      AnalyticsService.getMonthlyTrends(vm.months).then(function(data) {
        vm.trendData = data;
        vm.loading = false;
        vm.prepareChartData();
      });
    }
    vm.prepareChartData = function() {
      var labels = vm.trendData.map(function(t) { return t.month; });
      var values = vm.trendData.map(function(t) { return t.totalSpend; });
      vm.chartData = {
        labels: labels,
        datasets: [{
          label: 'Monthly Spend',
          data: values,
          borderColor: '#36A2EB',
          backgroundColor: 'rgba(54, 162, 235, 0.2)',
          fill: true
        }]
      };
    };
    vm.updateMonths = function() {
      vm.loading = true;
      loadTrendData();
    };
    loadTrendData();
  }]);
})();