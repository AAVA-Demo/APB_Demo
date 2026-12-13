(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('categoryChart', categoryChart);
  function categoryChart() {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        onSelect: '&'
      },
      template: '<canvas id="categoryChart" width="400" height="300"></canvas>',
      link: function(scope, element) {
        var canvas = element.find('canvas')[0];
        var ctx = canvas.getContext('2d');
        var chart = null;
        scope.$watch('data', function(newData) {
          if (newData && newData.categories && newData.categories.length > 0) {
            var labels = newData.categories.map(function(c) { return c.category; });
            var values = newData.categories.map(function(c) { return c.totalSpent; });
            var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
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
                maintainAspectRatio: true,
                onClick: function(evt, item) {
                  if (item.length > 0) {
                    var index = item[0]._index;
                    var category = newData.categories[index].category;
                    scope.$apply(function() {
                      scope.onSelect({category: category});
                    });
                  }
                }
              }
            });
          }
        });
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }
})();