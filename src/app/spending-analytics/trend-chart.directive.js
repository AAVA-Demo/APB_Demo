(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .directive('trendChart', ['AnalyticsEngineService', function(AnalyticsEngineService) {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          labels: '=',
          series: '='
        },
        template: '<canvas id="trend-line" class="chart chart-line" chart-data="data" chart-labels="labels" chart-series="series" chart-options="options"></canvas>',
        link: function(scope, element, attrs) {
          scope.options = {
            scales: {
              yAxes: [{
                ticks: {
                  beginAtZero: true,
                  callback: function(value) {
                    return '$' + value.toFixed(0);
                  }
                }
              }]
            }
          };
        }
      };
    }]);
})();