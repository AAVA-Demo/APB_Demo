angular.module('analyticsModule')
  .directive('chartDirective', [function() {
    return {
      restrict: 'E',
      scope: {
        config: '='
      },
      template: '<canvas id="{{chartId}}" width="400" height="300"></canvas>',
      link: function(scope, element) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        scope.$watch('config', function(newConfig) {
          if (newConfig && newConfig.type) {
            setTimeout(function() {
              const canvas = document.getElementById(scope.chartId);
              if (canvas) {
                const ctx = canvas.getContext('2d');
                new Chart(ctx, newConfig);
              }
            }, 100);
          }
        });
      }
    };
  }]);