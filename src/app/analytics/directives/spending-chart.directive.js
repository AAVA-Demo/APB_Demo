(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '<',
          onCategoryClick: '&'
        },
        template: '<div class="chart-container"><canvas id="spendingChart"></canvas></div>',
        link: function(scope, element) {
          let chart = null;
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              const canvas = element.find('canvas')[0];
              const ctx = canvas.getContext('2d');
              if (chart) {
                chart.destroy();
              }
              chart = new Chart(ctx, {
                type: 'pie',
                data: {
                  labels: newData.map(function(d) { return d.categoryName; }),
                  datasets: [{
                    data: newData.map(function(d) { return d.amount; }),
                    backgroundColor: newData.map(function(d) { return d.color; })
                  }]
                },
                options: {
                  responsive: true,
                  animation: { duration: 500 },
                  onClick: function(evt, item) {
                    if (item.length > 0) {
                      const index = item[0]._index;
                      const category = newData[index].categoryName;
                      if (scope.onCategoryClick) {
                        scope.$apply(function() {
                          scope.onCategoryClick({ category: category });
                        });
                      }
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