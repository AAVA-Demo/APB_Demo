(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('cardWiseSpend', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<div class="panel panel-default">' +
                  '  <div class="panel-heading">Card-wise Spending</div>' +
                  '  <div class="panel-body">' +
                  '    <canvas id="cardWiseChart" width="400" height="400"></canvas>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          var chart = null;
          scope.$watch('data', function(newData) {
            if (!newData || !newData.length) return;
            var ctx = element.find('canvas')[0].getContext('2d');
            var labels = newData.map(function(item) { return item.cardName; });
            var values = newData.map(function(item) { return item.amount; });
            if (chart) {
              chart.data.labels = labels;
              chart.data.datasets[0].data = values;
              chart.update();
            } else {
              chart = new Chart(ctx, {
                type: 'bar',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Spending by Card',
                    data: values,
                    backgroundColor: 'rgba(54, 162, 235, 0.6)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 1
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true,
                  scales: {
                    yAxes: [{
                      ticks: {
                        beginAtZero: true,
                        callback: function(value) {
                          return '$' + value.toLocaleString();
                        }
                      }
                    }]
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