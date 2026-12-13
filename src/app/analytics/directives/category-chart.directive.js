(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('categoryChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          onCategoryClick: '&'
        },
        template: '<canvas id="categoryChart" width="400" height="300"></canvas>',
        link: function(scope, element, attrs) {
          var chart = null;
          var canvas = element.find('canvas')[0];
          var ctx = canvas.getContext('2d');
          
          scope.$on('renderCharts', function(event, data) {
            if (data.category) {
              scope.chartData = data.category;
              scope.renderChart();
            }
          });
          
          scope.renderChart = function() {
            if (chart) {
              chart.destroy();
            }
            
            if (!scope.chartData || !scope.chartData.labels) return;
            
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: scope.chartData.labels,
                datasets: [{
                  data: scope.chartData.data,
                  backgroundColor: [
                    '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                    '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
                  ]
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
                onClick: function(evt, item) {
                  if (item.length > 0) {
                    var index = item[0]._index;
                    var category = scope.chartData.labels[index];
                    scope.$apply(function() {
                      scope.onCategoryClick({category: category});
                    });
                  }
                },
                legend: {
                  position: 'bottom'
                },
                title: {
                  display: true,
                  text: 'Category-Wise Spending'
                }
              }
            });
          };
          
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();