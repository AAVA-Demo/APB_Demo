(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('categoryBarChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<div class="chart-container"><canvas id="categoryBarChart"></canvas></div>',
        link: function(scope, element) {
          var chart = null;
          scope.$watch('data', function(newData) {
            if (!newData || !newData.categories) return;
            var ctx = element.find('canvas')[0].getContext('2d');
            var labels = [];
            var amounts = [];
            var colors = [];
            newData.categories.forEach(function(cat) {
              if (cat.totalAmount > 0) {
                labels.push(cat.categoryName);
                amounts.push(cat.totalAmount);
                colors.push(cat.color);
              }
            });
            if (chart) chart.destroy();
            chart = new Chart(ctx, {
              type: 'bar',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Spending by Category',
                  data: amounts,
                  backgroundColor: colors
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  yAxes: [{
                    ticks: { beginAtZero: true }
                  }]
                }
              }
            });
          });
          scope.$on('$destroy', function() {
            if (chart) chart.destroy();
          });
        }
      };
    }]);
})();