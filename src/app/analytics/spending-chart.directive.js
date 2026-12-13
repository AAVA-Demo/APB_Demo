(function() {
  'use strict';
  angular.module('creditCardApp').directive('spendingChart', ['$window', function($window) {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        onCategoryClick: '&'
      },
      template: '<div class="chart-container"><canvas id="spendingChart" width="400" height="200"></canvas></div>',
      link: function(scope, element, attrs) {
        var ctx = element.find('canvas')[0].getContext('2d');
        var chart = null;
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            var labels = newData.map(function(d) { return d.category; });
            var values = newData.map(function(d) { return d.totalSpend; });
            var colors = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#34495e', '#e67e22', '#95a5a6'];
            if (chart) {
              chart.destroy();
            }
            chart = new Chart(ctx, {
              type: 'pie',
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
                onClick: function(evt, item) {
                  if (item.length > 0) {
                    var index = item[0]._index;
                    var category = labels[index];
                    scope.onCategoryClick({category: category});
                    scope.$apply();
                  }
                }
              }
            });
          }
        });
      }
    };
  }]);
})();