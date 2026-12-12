(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          onCategoryClick: '&'
        },
        template: '<canvas id="spendingChart" width="400" height="400"></canvas>',
        link: function(scope, element, attrs) {
          var ctx = element.find('canvas')[0].getContext('2d');
          var chart = null;
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              if (chart) {
                chart.destroy();
              }
              var labels = newData.map(function(d) { return d.category; });
              var amounts = newData.map(function(d) { return d.totalAmount; });
              var colors = newData.map(function(d) { return d.color || '#3498db'; });
              chart = new Chart(ctx, {
                type: 'pie',
                data: {
                  labels: labels,
                  datasets: [{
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
                      scope.onCategoryClick({category: category});
                      scope.$apply();
                    }
                  }
                }
              });
            }
          }, true);
        }
      };
    }]);
})();