(function() {
  'use strict';
  angular.module('analyticsModule').directive('chartDirective', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        onCategoryClick: '&'
      },
      template: '<canvas id="categoryChart" width="400" height="300"></canvas>',
      link: function(scope, element, attrs) {
        var canvas = element.find('canvas')[0];
        var ctx = canvas.getContext('2d');
        var chart = null;
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            var labels = newData.map(function(d) { return d.categoryName; });
            var values = newData.map(function(d) { return d.totalSpend; });
            var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
            if (chart) chart.destroy();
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
                onClick: function(evt, item) {
                  if (item.length > 0) {
                    var index = item[0]._index;
                    var categoryName = labels[index];
                    scope.onCategoryClick({category: categoryName});
                    scope.$apply();
                  }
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