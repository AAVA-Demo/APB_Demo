(function() {
  'use strict';
  angular.module('creditCardApp.spendingAnalytics')
    .directive('categoryChart', ['CategorizationFactory', function(CategorizationFactory) {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          onCategoryClick: '&'
        },
        template: '<canvas id="categoryChart" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          let chart = null;
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              renderChart(newData);
            }
          });
          function renderChart(data) {
            const canvas = element.find('canvas')[0];
            const ctx = canvas.getContext('2d');
            if (chart) {
              chart.destroy();
            }
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: data.map(function(d) { return d.category; }),
                datasets: [{
                  data: data.map(function(d) { return d.totalAmount; }),
                  backgroundColor: [
                    '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                    '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
                  ]
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                onClick: function(evt, item) {
                  if (item.length > 0) {
                    const index = item[0]._index;
                    const category = data[index].category;
                    scope.$apply(function() {
                      scope.onCategoryClick({ category: category });
                    });
                  }
                },
                legend: {
                  position: 'right'
                },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem, chartData) {
                      const label = chartData.labels[tooltipItem.index];
                      const value = chartData.datasets[0].data[tooltipItem.index];
                      const percentage = data[tooltipItem.index].percentage;
                      return label + ': $' + value.toFixed(2) + ' (' + percentage + '%)';
                    }
                  }
                }
              }
            });
          }
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();