(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('chartDirective', [function() {
      return {
        restrict: 'A',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        link: function(scope, element, attrs) {
          var chart = null;
          var renderChart = function() {
            if (!scope.chartData) return;
            var ctx = element[0].getContext('2d');
            if (chart) {
              chart.destroy();
            }
            var config = {};
            if (scope.chartType === 'pie') {
              config = {
                type: 'pie',
                data: {
                  labels: scope.chartData.map(function(d) { return d.categoryName; }),
                  datasets: [{
                    data: scope.chartData.map(function(d) { return d.totalAmount; }),
                    backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  legend: { position: 'bottom' }
                }
              };
            } else if (scope.chartType === 'line') {
              config = {
                type: 'line',
                data: {
                  labels: scope.chartData.map(function(d) { return d.month; }),
                  datasets: [{
                    label: 'Monthly Spend',
                    data: scope.chartData.map(function(d) { return d.totalSpend; }),
                    borderColor: '#36A2EB',
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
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
            chart = new Chart(ctx, config);
          };
          scope.$watch('chartData', function(newVal) {
            if (newVal) {
              renderChart();
            }
          });
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();