(function() {
  'use strict';
  angular.module('transactionManagement').directive('cardSpendChart', cardSpendChart);
  function cardSpendChart() {
    return {
      restrict: 'E',
      scope: {
        summaries: '='
      },
      template: '<div class="chart-container"><canvas id="cardSpendChart" width="400" height="200"></canvas></div>',
      link: function(scope, element) {
        scope.$watch('summaries', function(newVal) {
          if (newVal && newVal.length > 0) {
            var ctx = document.getElementById('cardSpendChart').getContext('2d');
            var labels = newVal.map(function(s) { return s.cardName; });
            var data = newVal.map(function(s) { return s.totalSpend; });
            new Chart(ctx, {
              type: 'bar',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Total Spend',
                  data: data,
                  backgroundColor: 'rgba(54, 162, 235, 0.6)',
                  borderColor: 'rgba(54, 162, 235, 1)',
                  borderWidth: 1
                }]
              },
              options: {
                responsive: true,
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
        });
      }
    };
  }
})();