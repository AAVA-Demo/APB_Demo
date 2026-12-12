(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('categoryChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          onDrillDown: '&'
        },
        template: '<canvas id="categoryChart" width="400" height="400"></canvas>',
        link: function(scope, element, attrs) {
          var ctx = element.find('canvas')[0].getContext('2d');
          var chart = null;
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              if (chart) {
                chart.destroy();
              }
              var labels = newData.map(function(d) { return d.category; });
              var amounts = newData.map(function(d) { return d.totalSpend; });
              var colors = newData.map(function(d) { return d.color || '#2ecc71'; });
              chart = new Chart(ctx, {
                type: 'bar',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Total Spend',
                    data: amounts,
                    backgroundColor: colors
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  onClick: function(event, items) {
                    if (items.length > 0) {
                      var index = items[0]._index;
                      var category = labels[index];
                      scope.onDrillDown({category: category});
                      scope.$apply();
                    }
                  },
                  scales: {
                    yAxes: [{
                      ticks: {
                        beginAtZero: true
                      }
                    }]
                  }
                }
              });
            }
          }, true);
        }
      };
    }]);
})();