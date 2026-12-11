angular.module('creditCardApp').directive('spendChart', [function() {
  return {
    restrict: 'E',
    scope: {
      data: '=',
      type: '@'
    },
    template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
    link: function(scope, element, attrs) {
      scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
      var chart = null;
      scope.$watch('data', function(newData) {
        if (newData && newData.labels && newData.datasets) {
          var ctx = document.getElementById(scope.chartId);
          if (ctx) {
            if (chart) chart.destroy();
            chart = new Chart(ctx.getContext('2d'), {
              type: scope.type || 'line',
              data: newData,
              options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {mode: 'index', intersect: false}
              }
            });
          }
        }
      }, true);
      scope.$on('$destroy', function() {
        if (chart) chart.destroy();
      });
    }
  };
}]);