(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('categoryChart', function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="categoryChart" width="400" height="300"></canvas>',
        link: function(scope, element) {
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              const ctx = element.find('canvas')[0].getContext('2d');
              new Chart(ctx, {
                type: 'doughnut',
                data: {
                  labels: newData.map(d => d.category),
                  datasets: [{
                    data: newData.map(d => d.totalAmount),
                    backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  legend: {position: 'right'},
                  title: {display: true, text: 'Category-wise Spending'}
                }
              });
            }
          });
        }
      };
    });
})();