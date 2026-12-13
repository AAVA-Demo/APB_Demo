(function() {
  'use strict';
  angular.module('analytics.module').directive('spendingChart', [function() {
    return {
      restrict: 'E',
      scope: { data: '=', chartType: '=' },
      template: '<canvas id="spendingChart" width="400" height="200"></canvas>',
      link: function(scope, element) {
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            var ctx = element.find('canvas')[0].getContext('2d');
            var labels = [], values = [];
            if (scope.chartType === 'line') {
              labels = newData.map(function(d) { return d.month; });
              values = newData.map(function(d) { return d.totalAmount; });
            } else if (scope.chartType === 'pie') {
              labels = newData.map(function(d) { return d.categoryName; });
              values = newData.map(function(d) { return d.amount; });
            }
            new Chart(ctx, {
              type: scope.chartType === 'line' ? 'line' : 'pie',
              data: {
                labels: labels,
                datasets: [{ label: 'Spending', data: values, backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'] }]
              },
              options: { responsive: true, maintainAspectRatio: false }
            });
          }
        });
      }
    };
  }]);
})();