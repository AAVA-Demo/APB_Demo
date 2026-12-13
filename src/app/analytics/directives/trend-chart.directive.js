(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('trendChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '<'
        },
        template: '<div class="chart-container"><canvas id="trendChart"></canvas></div>',
        link: function(scope, element) {
          let chart = null;
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              const canvas = element.find('canvas')[0];
              const ctx = canvas.getContext('2d');
              if (chart) {
                chart.destroy();
              }
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: newData.map(function(d) { return d.month; }),
                  datasets: [{
                    label: 'Monthly Spend',
                    data: newData.map(function(d) { return d.totalSpend; }),
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    fill: true
                  }]
                },
                options: {
                  responsive: true,
                  animation: { duration: 500 },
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
          });
        }
      };
    }]);
})();