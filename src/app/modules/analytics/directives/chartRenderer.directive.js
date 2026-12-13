(function() {
  'use strict';
  angular.module('analytics.module').directive('chartRenderer', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@',
        chartTitle: '@'
      },
      template: '<div><h4>{{chartTitle}}</h4><canvas id="{{canvasId}}" width="400" height="200"></canvas></div>',
      link: function(scope, element, attrs) {
        scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        function renderChart() {
          if (!scope.chartData || !scope.chartType) return;
          $timeout(function() {
            var ctx = document.getElementById(scope.canvasId);
            if (!ctx) return;
            if (chart) chart.destroy();
            var config = {
              type: scope.chartType,
              data: scope.chartData,
              options: {
                responsive: true,
                maintainAspectRatio: true
              }
            };
            chart = new Chart(ctx, config);
          }, 100);
        }
        scope.$watch('chartData', function(newVal) {
          if (newVal) renderChart();
        }, true);
        scope.$on('$destroy', function() {
          if (chart) chart.destroy();
        });
      }
    };
  }]);
})();