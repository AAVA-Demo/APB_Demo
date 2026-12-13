(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('spendTrendChart', [spendTrendChart]);

  function spendTrendChart() {
    return {
      restrict: 'E',
      scope: {
        chartData: '='
      },
      template: '<canvas id="spendTrendCanvas" width="400" height="200"></canvas>',
      link: function(scope, element) {
        var canvas = element.find('canvas')[0];
        var ctx = canvas.getContext('2d');
        var chart;

        scope.$watch('chartData', function(newData) {
          if (newData && newData.length > 0) {
            var labels = newData.map(function(d) { return d.month; });
            var data = newData.map(function(d) { return d.totalSpend; });
            if (chart) {
              chart.destroy();
            }
            chart = new Chart(ctx, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spend',
                  data: data,
                  borderColor: 'rgb(75, 192, 192)',
                  backgroundColor: 'rgba(75, 192, 192, 0.2)',
                  tension: 0.1
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  yAxes: [{
                    ticks: {
                      beginAtZero: true,
                      callback: function(value) {
                        return '$' + value.toFixed(2);
                      }
                    }
                  }]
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