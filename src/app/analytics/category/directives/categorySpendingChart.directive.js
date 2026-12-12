(function() {
  'use strict';
  angular.module('analytics.categoryModule')
    .directive('categorySpendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          categoryData: '='
        },
        template: '<div class="chart-container"><h4>Category-wise Spending</h4><canvas id="categoryChart"></canvas></div>',
        link: function(scope, element) {
          let chart = null;
          scope.$watch('categoryData', function(newData) {
            if (newData && newData.length > 0) {
              const canvas = element.find('canvas')[0];
              const ctx = canvas.getContext('2d');
              if (chart) {
                chart.destroy();
              }
              chart = new Chart(ctx, {
                type: 'pie',
                data: {
                  labels: newData.map(function(item) { return item.category; }),
                  datasets: [{
                    data: newData.map(function(item) { return item.totalAmount; }),
                    backgroundColor: newData.map(function(item) { return item.color; })
                  }]
                },
                options: {
                  responsive: true,
                  plugins: {
                    legend: { position: 'bottom' },
                    title: { display: false }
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