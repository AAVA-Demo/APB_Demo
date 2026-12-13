(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          analytics: '='
        },
        template: '<div class="spending-chart"><h3>Category-Wise Spending</h3><chart-canvas chart-data="categoryChartData" chart-type="pie" chart-options="chartOptions"></chart-canvas><h3 style="margin-top: 30px;">Monthly Spending Trends</h3><chart-canvas chart-data="monthlyChartData" chart-type="line" chart-options="chartOptions"></chart-canvas></div>',
        link: function(scope, element, attrs) {
          scope.chartOptions = {responsive: true, maintainAspectRatio: true, legend: {display: true, position: 'bottom'}};
          scope.$watch('analytics', function(newAnalytics) {
            if (newAnalytics && newAnalytics.categoryBreakdown) {
              scope.categoryChartData = {
                labels: newAnalytics.categoryBreakdown.map(function(cat) { return cat.category; }),
                datasets: [{
                  data: newAnalytics.categoryBreakdown.map(function(cat) { return cat.amount; }),
                  backgroundColor: newAnalytics.categoryBreakdown.map(function(cat) { return cat.color; })
                }]
              };
            }
            if (newAnalytics && newAnalytics.monthlyTrends) {
              scope.monthlyChartData = {
                labels: newAnalytics.monthlyTrends.map(function(trend) { return trend.month; }),
                datasets: [{
                  label: 'Monthly Spend',
                  data: newAnalytics.monthlyTrends.map(function(trend) { return trend.totalSpend; }),
                  borderColor: '#36A2EB',
                  backgroundColor: 'rgba(54, 162, 235, 0.2)',
                  fill: true
                }]
              };
            }
          }, true);
        }
      };
    }]);
})();