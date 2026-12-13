(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('categoryChart', [function() {
      return {
        restrict: 'E',
        scope: { data: '=' },
        template: '<canvas id="categoryChart" width="400" height="300"></canvas>',
        link: function(scope, element) {
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              const ctx = element.find('canvas')[0].getContext('2d');
              const labels = newData.map(d => d.name);
              const amounts = newData.map(d => d.amount);
              const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
              new Chart(ctx, {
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
                  legend: { position: 'bottom' }
                }
              });
            }
          });
        }
      };
    }])
    .directive('trendChart', [function() {
      return {
        restrict: 'E',
        scope: { data: '=' },
        template: '<canvas id="trendChart" width="400" height="300"></canvas>',
        link: function(scope, element) {
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              const ctx = element.find('canvas')[0].getContext('2d');
              const labels = newData.map(d => d.month);
              const amounts = newData.map(d => d.totalSpend);
              new Chart(ctx, {
                type: 'line',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Monthly Spend',
                    data: amounts,
                    borderColor: '#36A2EB',
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    fill: true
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
            }
          });
        }
      };
    }]);
})();