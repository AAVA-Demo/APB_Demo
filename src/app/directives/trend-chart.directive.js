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
        link: function(scope, element, attrs) {
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              renderChart(newData);
            }
          });
          function renderChart(data) {
            const ctx = document.getElementById('trendChart');
            if (!ctx) return;
            const labels = data.map(function(item) { return item.month; });
            const amounts = data.map(function(item) { return item.totalSpend; });
            new Chart(ctx, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spend',
                  data: amounts,
                  borderColor: '#36A2EB',
                  backgroundColor: 'rgba(54, 162, 235, 0.2)',
                  borderWidth: 2,
                  fill: true
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  yAxes: [{
                    ticks: {
                      beginAtZero: true
                    }
                  }]
                },
                legend: {
                  display: true,
                  position: 'top'
                }
              }
            });
          }
        }
      };
    }]);
})();