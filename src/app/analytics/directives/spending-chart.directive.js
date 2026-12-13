(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        template: '<canvas id="spendingChart" width="400" height="200"></canvas>',
        link: function(scope, element) {
          var canvas = element.find('canvas')[0];
          var ctx = canvas.getContext('2d');
          var chart = null;
          
          scope.$watch('chartData', function(newData) {
            if (newData && newData.labels && newData.values) {
              if (chart) {
                chart.destroy();
              }
              
              var type = scope.chartType || 'bar';
              
              chart = new Chart(ctx, {
                type: type,
                data: {
                  labels: newData.labels,
                  datasets: [{
                    label: 'Spending by Category',
                    data: newData.values,
                    backgroundColor: [
                      'rgba(255, 99, 132, 0.6)',
                      'rgba(54, 162, 235, 0.6)',
                      'rgba(255, 206, 86, 0.6)',
                      'rgba(75, 192, 192, 0.6)',
                      'rgba(153, 102, 255, 0.6)',
                      'rgba(255, 159, 64, 0.6)',
                      'rgba(199, 199, 199, 0.6)',
                      'rgba(83, 102, 255, 0.6)',
                      'rgba(255, 99, 255, 0.6)'
                    ],
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 1
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: type === 'bar' ? {
                    yAxes: [{
                      ticks: {
                        beginAtZero: true
                      }
                    }]
                  } : {}
                }
              });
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