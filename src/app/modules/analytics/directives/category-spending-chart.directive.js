(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .directive('categorySpendingChart', ['AnalyticsEngineFactory', function(AnalyticsEngineFactory) {
      return {
        restrict: 'E',
        scope: {
          analytics: '='
        },
        template: '<div class="chart-container"><canvas id="categoryChart" width="400" height="400"></canvas></div>',
        link: function(scope, element, attrs) {
          var chart = null;
          scope.$watch('analytics', function(newVal) {
            if (newVal && newVal.categoryBreakdown) {
              renderChart(newVal.categoryBreakdown);
            }
          }, true);
          function renderChart(categoryBreakdown) {
            var ctx = element.find('#categoryChart')[0];
            if (!ctx) return;
            if (chart) chart.destroy();
            var labels = categoryBreakdown.map(function(cat) { return cat.category; });
            var data = categoryBreakdown.map(function(cat) { return cat.totalSpend; });
            var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: data,
                  backgroundColor: colors
                }]
              },
              options: {
                responsive: true,
                legend: { position: 'bottom' }
              }
            });
          }
        }
      };
    }]);
})();