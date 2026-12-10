(function() {
  'use strict';
  angular.module('creditcard.analytics').directive('cardSpendChart', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<canvas id="cardSpendChart" width="400" height="300"></canvas>',
      link: function(scope, element) {
        let chart = null;
        scope.$watch('data', function(newData) {
          if (!newData || newData.length === 0) return;
          const ctx = element.find('canvas')[0].getContext('2d');
          if (chart) chart.destroy();
          chart = new Chart(ctx, {
            type: 'bar',
            data: {
              labels: newData.map(d => d.cardName),
              datasets: [{
                label: 'Total Spend',
                data: newData.map(d => d.totalSpend),
                backgroundColor: '#4BC0C0'
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              title: {display: true, text: 'Card-wise Spending'},
              scales: {
                yAxes: [{ticks: {beginAtZero: true}}]
              },
              legend: {display: false}
            }
          });
        });
      }
    };
  }]);
})();