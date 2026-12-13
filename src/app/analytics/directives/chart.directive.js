(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('categoryChart', [function() {
      return {
        restrict: 'E',
        template: '<canvas id="categoryChart" width="400" height="300"></canvas>',
        link: function(scope, element) {
          var ctx = element.find('canvas')[0].getContext('2d');
          var chart = null;
          
          scope.$on('renderCategoryChart', function(event, data) {
            if (chart) chart.destroy();
            
            var labels = data.map(function(d) { return d.category; });
            var amounts = data.map(function(d) { return d.amount; });
            var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
            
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
                legend: { position: 'right' },
                title: { display: true, text: 'Category-Wise Spending' }
              }
            });
          });
        }
      };
    }])
    .directive('monthlyChart', [function() {
      return {
        restrict: 'E',
        template: '<canvas id="monthlyChart" width="400" height="300"></canvas>',
        link: function(scope, element) {
          var ctx = element.find('canvas')[0].getContext('2d');
          var chart = null;
          
          scope.$on('renderMonthlyChart', function(event, data) {
            if (chart) chart.destroy();
            
            var labels = data.map(function(d) { return d.month; });
            var amounts = data.map(function(d) { return d.totalSpend; });
            
            chart = new Chart(ctx, {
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
                },
                title: { display: true, text: 'Monthly Spend Trends' }
              }
            });
          });
        }
      };
    }])
    .directive('cardChart', [function() {
      return {
        restrict: 'E',
        template: '<canvas id="cardChart" width="400" height="300"></canvas>',
        link: function(scope, element) {
          var ctx = element.find('canvas')[0].getContext('2d');
          var chart = null;
          
          scope.$on('renderCardChart', function(event, data) {
            if (chart) chart.destroy();
            
            var labels = data.map(function(d) { return d.cardType + ' ' + d.cardNumber; });
            var amounts = data.map(function(d) { return d.totalSpend; });
            
            chart = new Chart(ctx, {
              type: 'bar',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Total Spend',
                  data: amounts,
                  backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56']
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  yAxes: [{
                    ticks: { beginAtZero: true }
                  }]
                },
                title: { display: true, text: 'Card-Wise Spending' }
              }
            });
          });
        }
      };
    }]);
})();