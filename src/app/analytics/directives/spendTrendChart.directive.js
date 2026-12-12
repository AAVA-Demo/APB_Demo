(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('spendTrendChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="trendChart" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          var canvas = element.find('canvas')[0];
          var ctx = canvas.getContext('2d');
          var chart = null;
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              var labels = newData.map(function(item) { return item.month; });
              var values = newData.map(function(item) { return item.totalSpend; });
              if (chart) {
                chart.destroy();
              }
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Monthly Spend',
                    data: values,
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
                          return '₹' + value.toLocaleString();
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
    }]);
})();