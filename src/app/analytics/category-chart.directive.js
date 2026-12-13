(function() {
  'use strict';
  angular.module('analyticsModule').directive('categoryChart', [function() {
    return {
      restrict: 'E',
      scope: {
        categories: '='
      },
      template: '<canvas id="category-chart-{{$id}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        var ctx = element.find('canvas')[0].getContext('2d');
        scope.$watch('categories', function(categories) {
          if (categories && categories.length > 0 && ctx) {
            var labels = categories.map(function(c) { return c.category; });
            var data = categories.map(function(c) { return c.amount; });
            var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
            new Chart(ctx, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: data,
                  backgroundColor: colors
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true
              }
            });
          }
        });
      }
    };
  }]);
})();