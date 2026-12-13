(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('chartDirective', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@',
          chartLabels: '=',
          chartOptions: '='
        },
        template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          scope.$watch('chartData', function(newData) {
            if (newData && newData.length > 0) {
              const ctx = document.getElementById(scope.chartId);
              if (ctx) {
                new Chart(ctx, {
                  type: scope.chartType || 'pie',
                  data: {
                    labels: scope.chartLabels || [],
                    datasets: [{
                      data: newData,
                      backgroundColor: [
                        '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
                        '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
                      ]
                    }]
                  },
                  options: scope.chartOptions || {responsive: true}
                });
              }
            }
          });
        }
      };
    }]);
})();