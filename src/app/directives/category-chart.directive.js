(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('categoryChart', [function() {
      return {
        restrict: 'E',
        scope: {
          categoryData: '=',
          onCategoryClick: '&'
        },
        template: '<canvas id="categoryChart" width="400" height="400"></canvas>',
        link: function(scope, element) {
          let chart = null;
          scope.$watch('categoryData', function(newData) {
            if (newData && newData.length > 0) {
              const canvas = element.find('canvas')[0];
              const ctx = canvas.getContext('2d');
              if (chart) {
                chart.destroy();
              }
              const labels = newData.map(function(c) { return c.category; });
              const data = newData.map(function(c) { return c.totalSpend; });
              const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
              chart = new Chart(ctx, {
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
                  onClick: function(evt, item) {
                    if (item.length > 0) {
                      const index = item[0]._index;
                      const category = newData[index].category;
                      scope.$apply(function() {
                        scope.onCategoryClick({ category: category });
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
    }]);
})();