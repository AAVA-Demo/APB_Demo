(function() {
  'use strict';
  angular.module('analyticsModule').directive('spendingChart', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<canvas id="categoryChart" width="400" height="300"></canvas>',
      link: function(scope, element, attrs) {
        scope.$watch('data', function(newVal) {
          if (newVal) {
            $timeout(function() {
              var ctx = element.find('canvas')[0];
              if (ctx && newVal.categoryBreakdown) {
                var labels = newVal.categoryBreakdown.map(function(c) { return c.category; });
                var data = newVal.categoryBreakdown.map(function(c) { return c.totalAmount; });
                new Chart(ctx, {
                  type: 'pie',
                  data: {
                    labels: labels,
                    datasets: [{
                      data: data,
                      backgroundColor: ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#e67e22', '#34495e', '#95a5a6']
                    }]
                  },
                  options: { responsive: true, maintainAspectRatio: false }
                });
              }
            }, 100);
          }
        });
      }
    };
  }]);
})();