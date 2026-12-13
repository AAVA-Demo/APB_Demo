(function() {
  'use strict';
  angular.module('analytics.module')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="spendingChart" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          let chart = null;
          scope.$watch('data', function(newData) {
            if (newData && newData.categoryBreakdown) {
              const ctx = element.find('canvas')[0].getContext('2d');
              if (chart) {
                chart.destroy();
              }
              const labels = newData.categoryBreakdown.map(cat => cat.categoryName);
              const amounts = newData.categoryBreakdown.map(cat => cat.amount);
              const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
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
                  legend: { position: 'right' },
                  title: { display: true, text: 'Category-wise Spending' }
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