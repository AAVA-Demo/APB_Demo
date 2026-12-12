(function() {
  'use strict';
  angular.module('analyticsModule').directive('spendingChart', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        type: '@',
        onCategoryClick: '&'
      },
      template: '<div class="chart-container"><canvas id="spendingChartCanvas" width="400" height="200"></canvas></div>',
      link: function(scope, element) {
        var canvas = element.find('canvas')[0];
        var ctx = canvas.getContext('2d');
        var chart = null;
        scope.$watch('data', function(newData) {
          if (!newData || !newData.categorySpending) return;
          var labels = newData.categorySpending.map(function(c) { return c.category; });
          var values = newData.categorySpending.map(function(c) { return c.totalAmount; });
          var chartType = scope.type || 'bar';
          if (chart) chart.destroy();
          chart = new Chart(ctx, {
            type: chartType,
            data: {
              labels: labels,
              datasets: [{
                label: 'Spending by Category',
                data: values,
                backgroundColor: ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#34495e', '#e67e22', '#95a5a6']
              }]
            },
            options: {
              responsive: true,
              onClick: function(evt, item) {
                if (item.length > 0) {
                  var index = item[0]._index;
                  var category = labels[index];
                  scope.onCategoryClick({ category: category });
                  scope.$apply();
                }
              }
            }
          });
        }, true);
      }
    };
  }]);
})();