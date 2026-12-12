(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          chartType: '@'
        },
        template: '<canvas id="spendingChart" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          var ctx = element.find('canvas')[0].getContext('2d');
          var chart = null;
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              if (chart) chart.destroy();
              var labels = newData.map(function(d) { return d.category; });
              var values = newData.map(function(d) { return d.totalAmount; });
              var colors = newData.map(function(d) { return d.color; });
              chart = new Chart(ctx, {
                type: scope.chartType || 'pie',
                data: {
                  labels: labels,
                  datasets: [{
                    data: values,
                    backgroundColor: colors
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  legend: {position: 'bottom'}
                }
              });
            }
          });
        }
      };
    }]);
})();