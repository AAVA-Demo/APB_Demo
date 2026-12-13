(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('categoryChart', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          onDrillDown: '&'
        },
        template: '<div><canvas id="categoryChart" width="400" height="200"></canvas></div>',
        link: function(scope, element, attrs) {
          let chart = null;
          function renderChart() {
            if (!scope.data || scope.data.length === 0) return;
            const ctx = element.find('canvas')[0].getContext('2d');
            const labels = scope.data.map(function(d) { return d.category; });
            const values = scope.data.map(function(d) { return d.totalSpend; });
            if (chart) chart.destroy();
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: values,
                  backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
                }]
              },
              options: {
                responsive: true,
                onClick: function(evt, item) {
                  if (item.length > 0) {
                    const index = item[0]._index;
                    const category = labels[index];
                    scope.$apply(function() {
                      scope.onDrillDown({category: category});
                    });
                  }
                }
              }
            });
          }
          scope.$watch('data', function(newVal) {
            if (newVal) {
              $timeout(renderChart, 100);
            }
          });
          scope.$on('$destroy', function() {
            if (chart) chart.destroy();
          });
        }
      };
    }]);
})();