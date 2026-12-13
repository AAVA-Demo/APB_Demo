(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('categoryBreakdown', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<div class="panel panel-default">' +
                  '  <div class="panel-heading">Category-wise Spending</div>' +
                  '  <div class="panel-body">' +
                  '    <canvas id="categoryChart" width="400" height="400"></canvas>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          var chart = null;
          scope.$watch('data', function(newData) {
            if (!newData || !newData.length) return;
            var ctx = element.find('canvas')[0].getContext('2d');
            var labels = newData.map(function(item) { return item.category; });
            var values = newData.map(function(item) { return item.amount; });
            var colors = [
              '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
              '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
            ];
            if (chart) {
              chart.data.labels = labels;
              chart.data.datasets[0].data = values;
              chart.update();
            } else {
              chart = new Chart(ctx, {
                type: 'doughnut',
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
                  legend: {
                    position: 'right'
                  }
                }
              });
            }
          });
          scope.$on('$destroy', function() {
            if (chart) chart.destroy();
          });
        }
      };
    }]);
})();