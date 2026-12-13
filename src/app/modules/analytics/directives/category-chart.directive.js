(function() {
  'use strict';
  angular.module('app.analytics')
    .directive('categoryChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<div class="category-chart-container">' +
                  '  <canvas id="categoryChart" width="400" height="400"></canvas>' +
                  '</div>',
        link: function(scope, element, attrs) {
          let chart = null;
          const canvas = element.find('canvas')[0];
          const ctx = canvas.getContext('2d');
          
          function renderChart(data) {
            if (!data || !data.categorySpending) return;
            if (chart) {
              chart.destroy();
            }
            const labels = data.categorySpending.map(function(c) { return c.category; });
            const amounts = data.categorySpending.map(function(c) { return c.amount; });
            const colors = [
              '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
              '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
            ];
            chart = new Chart(ctx, {
              type: 'doughnut',
              data: {
                labels: labels,
                datasets: [{
                  data: amounts,
                  backgroundColor: colors,
                  borderWidth: 2
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
                legend: {
                  position: 'right'
                },
                title: {
                  display: true,
                  text: 'Category-wise Spending'
                },
                animation: {
                  animateScale: true,
                  animateRotate: true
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