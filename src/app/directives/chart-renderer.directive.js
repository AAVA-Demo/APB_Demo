(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('chartRenderer', [function() {
      return {
        restrict: 'A',
        scope: {
          chartType: '@',
          chartData: '=',
          chartId: '@'
        },
        link: function(scope, element, attrs) {
          var chart = null;
          scope.$watch('chartData', function(newData) {
            if (newData && newData.length > 0) {
              renderChart();
            }
          });
          function renderChart() {
            if (chart) {
              chart.destroy();
            }
            var ctx = element[0].getContext('2d');
            var config = getChartConfig(scope.chartType, scope.chartData);
            chart = new Chart(ctx, config);
          }
          function getChartConfig(type, data) {
            if (type === 'pie') {
              return {
                type: 'pie',
                data: {
                  labels: data.map(function(d) { return d.category; }),
                  datasets: [{
                    data: data.map(function(d) { return d.amount; }),
                    backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true
                }
              };
            } else if (type === 'bar') {
              return {
                type: 'bar',
                data: {
                  labels: data.map(function(d) { return d.cardId; }),
                  datasets: [{
                    label: 'Spending by Card',
                    data: data.map(function(d) { return d.amount; }),
                    backgroundColor: '#36A2EB'
                  }]
                },
                options: {
                  responsive: true,
                  scales: {
                    yAxes: [{
                      ticks: {
                        beginAtZero: true
                      }
                    }]
                  }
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
                    borderColor: '#FF6384',
                    fill: false
                  }]
                },
                options: {
                  responsive: true,
                  scales: {
                    yAxes: [{
                      ticks: {
                        beginAtZero: true
                      }
                    }]
                  }
                }
              };
            }
          }
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();