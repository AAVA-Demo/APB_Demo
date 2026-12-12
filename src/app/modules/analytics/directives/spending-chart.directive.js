(function() {
  'use strict';
  angular.module('app.analytics')
    .directive('spendingChart', ['AggregationFactory', function(AggregationFactory) {
      return {
        restrict: 'E',
        scope: {
          categorySpending: '=',
          chartType: '@'
        },
        template: '<div class="chart-container"><canvas id="spendingChart" width="400" height="200"></canvas></div>',
        link: function(scope, element, attrs) {
          let chartInstance = null;
          const renderChart = function() {
            if (!scope.categorySpending || scope.categorySpending.length === 0) return;
            const ctx = element.find('canvas')[0].getContext('2d');
            const labels = scope.categorySpending.map(item => item.category);
            const data = scope.categorySpending.map(item => item.totalAmount);
            const backgroundColors = [
              '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
              '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
            ];
            if (chartInstance) {
              chartInstance.destroy();
            }
            chartInstance = new Chart(ctx, {
              type: scope.chartType || 'pie',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Spending by Category',
                  data: data,
                  backgroundColor: backgroundColors,
                  borderWidth: 1
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                legend: {
                  position: 'right'
                },
                onClick: function(evt, item) {
                  if (item && item.length > 0) {
                    const index = item[0]._index;
                    const category = labels[index];
                    scope.$apply(function() {
                      scope.$parent.vm.selectedCategory = category;
                    });
                  }
                }
              }
            });
          };
          scope.$watch('categorySpending', function(newVal) {
            if (newVal) {
              renderChart();
            }
          }, true);
          scope.$on('$destroy', function() {
            if (chartInstance) {
              chartInstance.destroy();
            }
          });
        }
      };
    }]);
})();