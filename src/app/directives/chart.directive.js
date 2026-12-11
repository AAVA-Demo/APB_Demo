(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('chartDirective', ['$timeout', chartDirective]);
  function chartDirective($timeout) {
    return {
      restrict: 'A',
      scope: {
        chartType: '@',
        chartData: '=',
        chartId: '@'
      },
      link: function(scope, element, attrs) {
        var chart = null;
        var renderChart = function() {
          if (!scope.chartData || !window.Chart) return;
          var ctx = element[0].getContext('2d');
          if (chart) {
            chart.destroy();
          }
          var chartConfig = {
            type: scope.chartType || 'bar',
            data: {},
            options: {
              responsive: true,
              maintainAspectRatio: true
            }
          };
          if (scope.chartType === 'pie' && Array.isArray(scope.chartData)) {
            chartConfig.data = {
              labels: scope.chartData.map(function(d) { return d.category; }),
              datasets: [{
                data: scope.chartData.map(function(d) { return d.totalAmount; }),
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
              }]
            };
          } else if (scope.chartType === 'line' && Array.isArray(scope.chartData)) {
            chartConfig.data = {
              labels: scope.chartData.map(function(d) { return d.month; }),
              datasets: [{
                label: 'Monthly Spend',
                data: scope.chartData.map(function(d) { return d.totalSpend; }),
                borderColor: '#36A2EB',
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                fill: true
              }]
            };
          }
          chart = new Chart(ctx, chartConfig);
        };
        scope.$watch('chartData', function(newVal) {
          if (newVal) {
            $timeout(renderChart, 100);
          }
        }, true);
        scope.$on('renderCategoryChart', function(event, data) {
          if (scope.chartId === 'categoryChart') {
            scope.chartData = data;
            $timeout(renderChart, 100);
          }
        });
        scope.$on('renderTrendChart', function(event, data) {
          if (scope.chartId === 'trendChart') {
            scope.chartData = data;
            $timeout(renderChart, 100);
          }
        });
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }
})();