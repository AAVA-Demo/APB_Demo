(function() {
  'use strict';
  angular.module('creditCardApp.analytics').directive('chartVisualization', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        type: '@',
        onClick: '&'
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            var canvas = element.find('canvas')[0];
            var ctx = canvas.getContext('2d');
            if (chart) chart.destroy();
            var labels = newData.map(function(item) { return item.category || item.month; });
            var values = newData.map(function(item) { return item.totalAmount || item.totalSpend; });
            chart = new Chart(ctx, {
              type: scope.type || 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: values,
                  backgroundColor: ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#34495e', '#e67e22', '#95a5a6']
                }]
              },
              options: {
                responsive: true,
                onClick: function(evt, item) {
                  if (item.length > 0 && scope.onClick) {
                    var index = item[0]._index;
                    scope.onClick({ category: labels[index] });
                  }
                }
              }
            });
          }
        });
        scope.$on('$destroy', function() {
          if (chart) chart.destroy();
        });
      }
    };
  }]);
})();