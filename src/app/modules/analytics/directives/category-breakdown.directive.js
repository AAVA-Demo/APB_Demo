(function() {
  'use strict';
  angular.module('app.analytics').directive('categoryBreakdown', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<canvas id="categoryChart" width="400" height="200"></canvas>',
      link: function(scope, element) {
        scope.$watch('data', function(newData) {
          if (newData && Object.keys(newData).length > 0) {
            var ctx = element.find('canvas')[0].getContext('2d');
            var categories = Object.keys(newData);
            var amounts = categories.map(function(cat) { return newData[cat].amount; });
            var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
            new Chart(ctx, {
              type: 'pie',
              data: {
                labels: categories,
                datasets: [{
                  data: amounts,
                  backgroundColor: colors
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
        });
      }
    };
  }]);
})();