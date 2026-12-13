(function() {
  'use strict';
  angular.module('app.analytics')
    .directive('chartVisualization', ['CategoryService', '$timeout', function(CategoryService, $timeout) {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          chartType: '@'
        },
        template: '<canvas id="analyticsChart" width="400" height="200"></canvas>',
        link: function(scope, element) {
          var canvas = element.find('canvas')[0];
          var chart = null;
          scope.$watch('data', function(newData) {
            if (newData && newData.categoryBreakdown) {
              $timeout(function() {
                if (chart) {
                  chart.destroy();
                }
                var ctx = canvas.getContext('2d');
                var labels = newData.categoryBreakdown.map(function(cat) { return cat.categoryName; });
                var values = newData.categoryBreakdown.map(function(cat) { return cat.totalAmount; });
                var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
                chart = new Chart(ctx, {
                  type: scope.chartType || 'pie',
                  data: {
                    labels: labels,
                    datasets: [{
                      data: values,
                      backgroundColor: colors
                    }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'bottom'
                      },
                      tooltip: {
                        callbacks: {
                          label: function(context) {
                            var label = context.label || '';
                            var value = context.parsed || 0;
                            return label + ': ₹' + value.toLocaleString();
                          }
                        }
                      }
                    }
                  }
                });
              }, 100);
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