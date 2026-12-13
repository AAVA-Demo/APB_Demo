(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['SpendingAnalyticsService', '$scope', function(SpendingAnalyticsService, $scope) {
      const vm = this;
      vm.analytics = null;
      vm.loading = true;
      vm.error = null;
      vm.chartData = null;
      vm.categoryChartData = null;
      vm.init = function() {
        const endDate = new Date();
        const startDate = new Date();
        startDate.setMonth(startDate.getMonth() - 12);
        const dateRange = {
          startDate: startDate.toISOString().split('T')[0],
          endDate: endDate.toISOString().split('T')[0]
        };
        SpendingAnalyticsService.getAnalytics(dateRange)
          .then(function(analytics) {
            vm.analytics = analytics;
            vm.prepareChartData();
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
            $scope.$apply();
          });
      };
      vm.prepareChartData = function() {
        const labels = vm.analytics.monthlyTrends.map(function(t) { return t.month; });
        const data = vm.analytics.monthlyTrends.map(function(t) { return t.totalSpend; });
        vm.chartData = {
          labels: labels,
          datasets: [{
            label: 'Monthly Spend',
            data: data,
            borderColor: '#3498db',
            backgroundColor: 'rgba(52, 152, 219, 0.1)',
            fill: true
          }]
        };
        const categories = Object.keys(vm.analytics.categoryBreakdown);
        const categoryValues = categories.map(function(cat) { return vm.analytics.categoryBreakdown[cat]; });
        vm.categoryChartData = {
          labels: categories,
          datasets: [{
            label: 'Category Spending',
            data: categoryValues,
            backgroundColor: ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#34495e', '#e67e22', '#95a5a6']
          }]
        };
      };
      vm.formatCurrency = function(value) {
        return '$' + (value || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
      };
      vm.getCategoryPercentage = function(category) {
        const total = Object.values(vm.analytics.categoryBreakdown).reduce(function(sum, val) { return sum + val; }, 0);
        return total > 0 ? ((vm.analytics.categoryBreakdown[category] / total) * 100).toFixed(1) : 0;
      };
      vm.init();
    }]);
})();