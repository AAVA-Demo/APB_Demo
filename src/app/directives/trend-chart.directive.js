(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('trendChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="trendChart" width="400" height="300"></canvas>',
        link: function(scope, element) {
          var canvas = element.find('canvas')[0];
          var chart = null;
          scope.$watch('data', function(newData) {
            if (!newData || newData.length === 0) return;
            var labels = newData.map(function(d) { return d.month; });
            var values = newData.map(function(d) { return d.totalSpent; });
            if (chart) chart.destroy();
            chart = new Chart(canvas, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spending',
                  data: values,
                  borderColor: '#3498db',
                  backgroundColor: 'rgba(52, 152, 219, 0.1)',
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
                      callback: function(value) { return '$' + value.toFixed(0); }
                    }
                  }]
                },
                legend: { display: true, position: 'top' },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem) {
                      return 'Spent: $' + tooltipItem.yLabel.toFixed(2);
                    }
                  }
                }
              }
            });
          });
        }
      };
    }]);
})();