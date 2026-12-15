(function() {
  'use strict';
  angular.module('creditCard.trends')
    .directive('cardComparisonChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<div class="chart-container"><canvas id="cardComparisonChart"></canvas></div>',
        link: function(scope, element) {
          var chart = null;
          scope.$watch('data', function(newData) {
            if (!newData || !newData.cards) return;
            var ctx = element.find('canvas')[0].getContext('2d');
            var labels = [];
            var totalSpends = [];
            var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'];
            newData.cards.forEach(function(card, idx) {
              labels.push(card.cardName);
              var total = 0;
              if (card.monthlySpend) {
                card.monthlySpend.forEach(function(ms) {
                  total += ms.amount;
                });
              }
              totalSpends.push(total);
            });
            if (chart) chart.destroy();
            chart = new Chart(ctx, {
              type: 'bar',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Total Spend by Card',
                  data: totalSpends,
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