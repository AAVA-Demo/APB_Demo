(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .directive('analyticsChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        template: '<div class="chart-container"><canvas id="{{chartId}}"></canvas></div>',
        link: function(scope, element, attrs) {
          scope.chartId = 'analytics-chart-' + Math.random().toString(36).substr(2, 9);
          scope.$watch('chartData', function(newData) {
            if (newData && newData.categoryLabels) {
              var ctx = element.find('canvas')[0].getContext('2d');
              if (scope.chartType === 'line') {
                new Chart(ctx, {
                  type: 'line',
                  data: {
                    labels: newData.monthLabels,
                    datasets: [{
                      label: 'Monthly Spend',
                      data: newData.monthAmounts,
                      borderColor: '#36A2EB',
                      fill: false
                    }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: true
                  }
                });
              } else {
                new Chart(ctx, {
                  type: 'pie',
                  data: {
                    labels: newData.categoryLabels,
                    datasets: [{
                      data: newData.categoryAmounts,
                      backgroundColor: newData.categoryColors
                    }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: true
                  }
                });
              }
            }
          });
        }
      };
    }]);
})();