(function() {
  'use strict';
  angular.module('analyticsModule').controller('AnalyticsController', ['$scope', 'analyticsService', function($scope, analyticsService) {
    var vm = this;
    vm.analytics = null;
    vm.loading = true;
    vm.selectedCategory = null;
    analyticsService.getSpendingAnalytics(12).then(function(data) {
      vm.analytics = data;
      vm.prepareCharts();
      vm.loading = false;
    }).catch(function() {
      vm.loading = false;
    });
    vm.prepareCharts = function() {
      if (!vm.analytics) return;
      vm.trendChartData = {
        labels: vm.analytics.monthlyTrend.map(function(t) { return t.month; }),
        datasets: [{
          label: 'Monthly Spend',
          data: vm.analytics.monthlyTrend.map(function(t) { return t.amount; }),
          borderColor: '#3498db',
          backgroundColor: 'rgba(52, 152, 219, 0.2)',
          fill: true
        }]
      };
      vm.categoryChartData = {
        labels: vm.analytics.categoryBreakdown.map(function(c) { return c.category; }),
        datasets: [{
          data: vm.analytics.categoryBreakdown.map(function(c) { return c.amount; }),
          backgroundColor: ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#34495e', '#e67e22', '#95a5a6']
        }]
      };
    };
    vm.filterByCategory = function(category) {
      vm.selectedCategory = category;
    };
  }]);
})();