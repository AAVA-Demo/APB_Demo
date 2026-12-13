(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('spendingChart', ['$window', spendingChart]);
  function spendingChart($window) {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        type: '@'
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            renderChart(newData);
          }
        }, true);
        function renderChart(data) {
          var canvas = element.find('canvas')[0];
          var ctx = canvas.getContext('2d');
          if (chart) {
            chart.destroy();
          }
          if (scope.type === 'category') {
            var labels = data.map(function(item) { return item.category; });
            var values = data.map(function(item) { return item.totalAmount; });
            var colors = generateColors(data.length);
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: values,
                  backgroundColor: colors
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                legend: {position: 'right'},
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem, data) {
                      var label = data.labels[tooltipItem.index] || '';
                      var value = data.datasets[0].data[tooltipItem.index];
                      return label + ': ₹' + value.toLocaleString();
                    }
                  }
                }
              }
            });
          } else if (scope.type === 'trend') {
            var labels = data.map(function(item) { return item.month; });
            var values = data.map(function(item) { return item.totalSpend; });
            chart = new Chart(ctx, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spend',
                  data: values,
                  borderColor: 'rgb(75, 192, 192)',
                  backgroundColor: 'rgba(75, 192, 192, 0.2)',
                  fill: true
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  yAxes: [{
                    ticks: {
                      callback: function(value) {
                        return '₹' + value.toLocaleString();
                      }
                    }
                  }]
                },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem) {
                      return 'Spend: ₹' + tooltipItem.yLabel.toLocaleString();
                    }
                  }
                }
              }
            });
          }
        }
        function generateColors(count) {
          var colors = [
            'rgba(255, 99, 132, 0.8)',
            'rgba(54, 162, 235, 0.8)',
            'rgba(255, 206, 86, 0.8)',
            'rgba(75, 192, 192, 0.8)',
            'rgba(153, 102, 255, 0.8)',
            'rgba(255, 159, 64, 0.8)',
            'rgba(199, 199, 199, 0.8)',
            'rgba(83, 102, 255, 0.8)',
            'rgba(255, 99, 255, 0.8)'
          ];
          return colors.slice(0, count);
        }
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }
})();