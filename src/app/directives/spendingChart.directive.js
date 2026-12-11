(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartType: '=',
          chartLabels: '=',
          chartData: '=',
          chartSeries: '='
        },
        template: '<div class="chart-container"><canvas id="chart-{{ $id }}" class="chart chart-{{ chartType }}" chart-data="chartData" chart-labels="chartLabels" chart-series="chartSeries"></canvas></div>',
        link: function(scope, element) {
          scope.$watchGroup(['chartData', 'chartLabels'], function(newVals) {
            if (newVals[0] && newVals[1]) {
              const canvas = element.find('canvas')[0];
              const ctx = canvas.getContext('2d');
              if (scope.chartType === 'pie') {
                new Chart(ctx, {
                  type: 'pie',
                  data: {
                    labels: scope.chartLabels,
                    datasets: [{
                      data: scope.chartData,
                      backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                    }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: false
                  }
                });
              } else if (scope.chartType === 'line') {
                new Chart(ctx, {
                  type: 'line',
                  data: {
                    labels: scope.chartLabels,
                    datasets: [{
                      label: scope.chartSeries ? scope.chartSeries[0] : 'Data',
                      data: scope.chartData[0],
                      borderColor: '#36A2EB',
                      fill: false
                    }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                      yAxes: [{
                        ticks: {
                          beginAtZero: true
                        }
                      }]
                    }
                  }
                });
              }
            }
          });
        }
      };
    }]);
})();