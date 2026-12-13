(function() {
  'use strict';
  angular.module('analyticsModule').directive('categoryChart', categoryChart);
  function categoryChart() {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<canvas id="categoryChart" width="400" height="400"></canvas>',
      link: function(scope, element) {
        var canvas = element.find('canvas')[0];
        var ctx = canvas.getContext('2d');
        var chart = null;
        scope.$watch('data', function(newData) {
          if (newData && newData.labels && newData.values) {
            if (chart) {
              chart.destroy();
            }
            chart = new Chart(ctx, {
              type: 'doughnut',
              data: {
                labels: newData.labels,
                datasets: [{
                  data: newData.values,
                  backgroundColor: newData.colors
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
                legend: {
                  position: 'bottom'
                },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem, data) {
                      var label = data.labels[tooltipItem.index] || '';
                      var value = data.datasets[0].data[tooltipItem.index];
                      return label + ': $' + value.toFixed(2);
                    }
                  }
                }
              }
            });
          }
        }, true);
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }
})();