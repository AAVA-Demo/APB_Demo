(function() {
  'use strict';
  angular.module('app.analytics').directive('spendingChart', spendingChart);
  spendingChart.$inject = ['$window'];
  function spendingChart($window) {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      template: '<canvas id="chart-{{ chartId }}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        scope.$watch('chartData', function(newData) {
          if (newData && newData.length > 0) {
            renderChart(newData);
          }
        }, true);
        function renderChart(data) {
          var canvas = element.find('canvas')[0];
          if (!canvas) return;
          var ctx = canvas.getContext('2d');
          if (chart) chart.destroy();
          var chartConfig = buildChartConfig(data, scope.chartType);
          chart = new Chart(ctx, chartConfig);
        }
        function buildChartConfig(data, type) {
          if (type === 'pie') {
            return {
              type: 'pie',
              data: {
                labels: data.map(function(d) { return d.category; }),
                datasets: [{
                  data: data.map(function(d) { return d.totalAmount; }),
                  backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                legend: { position: 'right' }
              }
            };
          } else if (type === 'line') {
            return {
              type: 'line',
              data: {
                labels: data.map(function(d) { return d.month; }),
                datasets: [{
                  label: 'Monthly Spend',
                  data: data.map(function(d) { return d.totalSpend; }),
                  borderColor: '#007bff',
                  backgroundColor: 'rgba(0,123,255,0.1)',
                  fill: true
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  yAxes: [{
                    ticks: { beginAtZero: true }
                  }]
                }
              }
            };
          }
          return {};
        }
        angular.element($window).on('resize', function() {
          if (chart) chart.resize();
        });
        scope.$on('$destroy', function() {
          if (chart) chart.destroy();
          angular.element($window).off('resize');
        });
      }
    };
  }
})();