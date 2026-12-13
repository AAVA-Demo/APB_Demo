(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('categoryChart', [categoryChart]);

  function categoryChart() {
    return {
      restrict: 'E',
      scope: {
        chartData: '='
      },
      template: '<canvas id="categoryCanvas" width="400" height="200"></canvas>',
      link: function(scope, element) {
        var canvas = element.find('canvas')[0];
        var ctx = canvas.getContext('2d');
        var chart;

        scope.$watch('chartData', function(newData) {
          if (newData && newData.length > 0) {
            var labels = newData.map(function(d) { return d.category; });
            var data = newData.map(function(d) { return d.totalSpend; });
            var colors = [
              'rgba(255, 99, 132, 0.6)',
              'rgba(54, 162, 235, 0.6)',
              'rgba(255, 206, 86, 0.6)',
              'rgba(75, 192, 192, 0.6)',
              'rgba(153, 102, 255, 0.6)',
              'rgba(255, 159, 64, 0.6)',
              'rgba(199, 199, 199, 0.6)',
              'rgba(83, 102, 255, 0.6)',
              'rgba(255, 99, 255, 0.6)'
            ];
            if (chart) {
              chart.destroy();
            }
            chart = new Chart(ctx, {
              type: 'doughnut',
              data: {
                labels: labels,
                datasets: [{
                  data: data,
                  backgroundColor: colors.slice(0, labels.length)
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                legend: {
                  position: 'right'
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