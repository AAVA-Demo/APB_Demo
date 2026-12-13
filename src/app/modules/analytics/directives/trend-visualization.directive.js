(function() {
  'use strict';
  angular.module('app.analytics')
    .directive('trendVisualization', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<div class="trend-chart-container">' +
                  '  <canvas id="trendChart" width="800" height="400"></canvas>' +
                  '</div>',
        link: function(scope, element, attrs) {
          let chart = null;
          const canvas = element.find('canvas')[0];
          const ctx = canvas.getContext('2d');
          
          function renderChart(data) {
            if (!data || !data.monthlyTrends) return;
            if (chart) {
              chart.destroy();
            }
            const labels = data.monthlyTrends.map(function(m) { return m.month; });
            const amounts = data.monthlyTrends.map(function(m) { return m.totalAmount; });
            chart = new Chart(ctx, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spending',
                  data: amounts,
                  backgroundColor: 'rgba(54, 162, 235, 0.2)',
                  borderColor: 'rgba(54, 162, 235, 1)',
                  borderWidth: 2,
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
                title: {
                  display: true,
                  text: 'Monthly Spending Trends'
                },
                legend: {
                  display: true,
                  position: 'top'
                }
              }
            });
          }
          
          scope.$watch('data', function(newData) {
            if (newData) {
              renderChart(newData);
            }
          }, true);
          
          scope.$on('analyticsDataUpdated', function(event, data) {
            renderChart(data);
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