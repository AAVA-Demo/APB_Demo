(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('spendingChart', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          onCategoryClick: '&'
        },
        template: '<canvas id="spendingChart" width="400" height="300"></canvas>',
        link: function(scope, element, attrs) {
          var chart = null;
          var canvas = element.find('canvas')[0];
          var ctx = canvas.getContext('2d');
          
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              $timeout(function() {
                if (chart) {
                  chart.destroy();
                }
                var labels = newData.map(function(d) { return d.category; });
                var values = newData.map(function(d) { return d.totalSpend; });
                var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
                chart = new Chart(ctx, {
                  type: 'pie',
                  data: {
                    labels: labels,
                    datasets: [{
                      data: values,
                      backgroundColor: colors
                    }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    onClick: function(evt, item) {
                      if (item.length > 0) {
                        var index = item[0]._index;
                        var category = newData[index];
                        scope.$apply(function() {
                          scope.onCategoryClick({category: category});
                        });
                      }
                    }
                  }
                });
              }, 100);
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