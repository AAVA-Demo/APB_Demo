(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('chartDirective', ['$timeout', function($timeout) {
      return {
        restrict: 'A',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        link: function(scope, element, attrs) {
          let chart = null;
          function renderChart() {
            if (!scope.chartData || scope.chartData.length === 0) return;
            const ctx = element[0].getContext('2d');
            if (chart) {
              chart.destroy();
            }
            if (scope.chartType === 'line') {
              const labels = scope.chartData.map(function(d) { return d.month; });
              const data = scope.chartData.map(function(d) { return d.totalSpend; });
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Monthly Spend',
                    data: data,
                    borderColor: 'rgba(75, 192, 192, 1)',
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    fill: true
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true,
                  scales: {
                    yAxes: [{ ticks: { beginAtZero: true } }]
                  }
                }
              });
            } else if (scope.chartType === 'pie') {
              const labels = scope.chartData.map(function(d) { return d.category; });
              const data = scope.chartData.map(function(d) { return d.amount; });
              const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#C9CBCF', '#8BC34A', '#FF5722'];
              chart = new Chart(ctx, {
                type: 'pie',
                data: {
                  labels: labels,
                  datasets: [{
                    data: data,
                    backgroundColor: colors.slice(0, data.length)
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true
                }
              });
            }
          }
          scope.$watch('chartData', function(newVal, oldVal) {
            if (newVal) {
              $timeout(renderChart, 100);
            }
          }, true);
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();