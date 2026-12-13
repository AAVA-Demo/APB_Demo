(function() {
  'use strict';
  angular.module('app.analytics').directive('categoryChart', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<canvas id="categoryChart" width="400" height="300"></canvas>',
      link: function(scope, element) {
        let chart = null;
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            const ctx = element.find('canvas')[0].getContext('2d');
            const labels = newData.map(function(item) { return item.category; });
            const values = newData.map(function(item) { return item.totalSpend; });
            const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
            if (chart) {
              chart.destroy();
            }
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: values,
                  backgroundColor: colors.slice(0, labels.length)
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
                legend: {
                  position: 'bottom'
                }
              }
            });
          }
        }, true);
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }]);
})();