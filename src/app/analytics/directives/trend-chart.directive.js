(function() {
  'use strict';
  angular.module('creditcard.analytics').directive('trendChart', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<canvas id="trendChart" width="400" height="300"></canvas>',
      link: function(scope, element) {
        let chart = null;
        scope.$watch('data', function(newData) {
          if (!newData || newData.length === 0) return;
          const ctx = element.find('canvas')[0].getContext('2d');
          if (chart) chart.destroy();
          chart = new Chart(ctx, {
            type: 'line',
            data: {
              labels: newData.map(d => d.month),
              datasets: [{
                label: 'Monthly Spend',
                data: newData.map(d => d.totalSpend),
                borderColor: '#36A2EB',
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                fill: true
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              title: {display: true, text: 'Monthly Spend Trend'},
              scales: {
                yAxes: [{ticks: {beginAtZero: true}}]
              }
            }
          });
        });
      }
    };
  }]);
})();