(function() {
  'use strict';
  angular.module('app.analytics')
    .directive('trendChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="trendChart"></canvas>',
        link: function(scope, element) {
          var chart;
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              var ctx = element.find('canvas')[0].getContext('2d');
              if (chart) {
                chart.destroy();
              }
              var labels = newData.map(function(d) { return d.month; });
              var values = newData.map(function(d) { return d.totalSpend; });
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Monthly Spend',
                    data: values,
                    borderColor: '#36A2EB',
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    fill: true
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true,
                  scales: {
                    yAxes: [{
                      ticks: {
                        beginAtZero: true
                      }
                    }]
                  },
                  animation: {
                    duration: 300
                  }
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