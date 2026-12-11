(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
        link: function(scope, element) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          var chart = null;
          scope.$watch('chartData', function(newData) {
            if (newData && newData.labels && newData.datasets) {
              var ctx = element.find('canvas')[0].getContext('2d');
              if (chart) chart.destroy();
              chart = new Chart(ctx, {
                type: scope.chartType || 'line',
                data: newData,
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  legend: {display: true},
                  scales: scope.chartType === 'pie' ? {} : {
                    yAxes: [{ticks: {beginAtZero: true}}]
                  }
                }
              });
            }
          }, true);
          scope.$on('$destroy', function() {
            if (chart) chart.destroy();
          });
        }
      };
    }]);
})();