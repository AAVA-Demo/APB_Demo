(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('categoryChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="categoryChart"></canvas>',
        link: function(scope, element, attrs) {
          let chart = null;
          scope.$watch('data', function(newData) {
            if (!newData) return;
            const ctx = element.find('canvas')[0].getContext('2d');
            if (chart) chart.destroy();
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: newData.labels,
                datasets: [{
                  data: newData.values,
                  backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                legend: { position: 'right' },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem, data) {
                      const label = data.labels[tooltipItem.index];
                      const value = data.datasets[0].data[tooltipItem.index];
                      const percentage = newData.percentages[tooltipItem.index];
                      return label + ': $' + value.toFixed(2) + ' (' + percentage + '%)';
                    }
                  }
                }
              }
            });
          });
        }
      };
    }]);
})();