(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="spendingChart" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          let chart = null;
          
          function renderChart() {
            if (!scope.data || scope.data.length === 0) return;
            
            const ctx = element.find('canvas')[0].getContext('2d');
            const labels = scope.data.map(function(item) { return item.category; });
            const amounts = scope.data.map(function(item) { return item.totalAmount; });
            const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
            
            if (chart) {
              chart.destroy();
            }
            
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: amounts,
                  backgroundColor: colors.slice(0, labels.length)
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                legend: {
                  position: 'bottom'
                }
              }
            });
          }
          
          scope.$watch('data', function(newVal) {
            if (newVal) {
              renderChart();
            }
          });
        }
      };
    }]);
})();