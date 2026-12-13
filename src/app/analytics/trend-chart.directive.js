(function() {
  'use strict';
  angular.module('analyticsModule').directive('trendChart', trendChart);
  function trendChart() {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<canvas id="trendChart" width="400" height="400"></canvas>',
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
              type: 'line',
              data: {
                labels: newData.labels,
                datasets: [{
                  label: 'Monthly Spend',
                  data: newData.values,
                  borderColor: '#36A2EB',
                  backgroundColor: 'rgba(54, 162, 235, 0.2)',
                  fill: true,
                  tension: 0.4
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                  yAxes: [{
                    ticks: {
                      beginAtZero: true,
                      callback: function(value) {
                        return '$' + value.toFixed(0);
                      }
                    }
                  }]
                },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem) {
                      return 'Spend: $' + tooltipItem.yLabel.toFixed(2);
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