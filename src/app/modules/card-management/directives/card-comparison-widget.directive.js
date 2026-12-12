(function() {
  'use strict';
  angular.module('cardManagement')
    .directive('cardComparisonWidget', ['CardComparisonFactory', function(CardComparisonFactory) {
      return {
        restrict: 'E',
        scope: {
          selectedCards: '='
        },
        template: '<div class="comparison-widget"><div ng-if="comparison"><h4>Card Comparison</h4><canvas id="comparisonChart" width="400" height="200"></canvas></div></div>',
        link: function(scope, element, attrs) {
          var chart = null;
          scope.$watch('selectedCards', function(newVal) {
            if (newVal && newVal.length > 0) {
              scope.comparison = CardComparisonFactory.compareCards(newVal);
              renderChart(scope.comparison);
            } else {
              scope.comparison = null;
              if (chart) {
                chart.destroy();
                chart = null;
              }
            }
          }, true);
          function renderChart(comparison) {
            var ctx = element.find('#comparisonChart')[0];
            if (!ctx) return;
            if (chart) chart.destroy();
            var labels = comparison.cards.map(function(c) { return c.cardNumber; });
            chart = new Chart(ctx, {
              type: 'bar',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spend',
                  data: comparison.comparisonMetrics.totalSpend,
                  backgroundColor: 'rgba(54, 162, 235, 0.6)'
                }]
              },
              options: {
                responsive: true,
                scales: {
                  yAxes: [{ ticks: { beginAtZero: true } }]
                }
              }
            });
          }
        }
      };
    }]);
})();