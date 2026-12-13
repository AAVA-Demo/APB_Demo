(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('AnalyticsController', ['$scope', '$q', 'AnalyticsService', function($scope, $q, AnalyticsService) {
      var vm = this;
      vm.loading = false;
      vm.error = null;
      vm.monthlyTrendsChart = null;
      vm.cardWiseChart = null;
      vm.categoryWiseChart = null;

      function loadAnalytics() {
        vm.loading = true;
        vm.error = null;
        $q.all([
          AnalyticsService.getMonthlyTrends(),
          AnalyticsService.getCardWiseSpend(),
          AnalyticsService.getCategoryWiseSpend()
        ])
          .then(function(results) {
            var monthlyTrends = results[0];
            var cardWiseSpend = results[1];
            var categoryWiseSpend = results[2];

            vm.monthlyTrendsChart = {
              type: 'line',
              data: {
                labels: monthlyTrends.map(function(d) { return d.month; }),
                datasets: [{
                  label: 'Monthly Spend',
                  data: monthlyTrends.map(function(d) { return d.totalSpend; }),
                  borderColor: 'rgb(75, 192, 192)',
                  backgroundColor: 'rgba(75, 192, 192, 0.2)',
                  tension: 0.1
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  yAxes: [{
                    ticks: {
                      beginAtZero: true,
                      callback: function(value) { return '$' + value.toLocaleString(); }
                    }
                  }]
                },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem) {
                      return 'Spend: $' + tooltipItem.yLabel.toLocaleString();
                    }
                  }
                }
              }
            };

            vm.cardWiseChart = {
              type: 'bar',
              data: {
                labels: cardWiseSpend.map(function(d) { return d.cardName; }),
                datasets: [{
                  label: 'Card Spend',
                  data: cardWiseSpend.map(function(d) { return d.totalSpend; }),
                  backgroundColor: ['rgba(255, 99, 132, 0.6)', 'rgba(54, 162, 235, 0.6)', 'rgba(255, 206, 86, 0.6)']
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  yAxes: [{
                    ticks: {
                      beginAtZero: true,
                      callback: function(value) { return '$' + value.toLocaleString(); }
                    }
                  }]
                },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem) {
                      return 'Spend: $' + tooltipItem.yLabel.toLocaleString();
                    }
                  }
                }
              }
            };

            vm.categoryWiseChart = {
              type: 'doughnut',
              data: {
                labels: categoryWiseSpend.map(function(d) { return d.category; }),
                datasets: [{
                  data: categoryWiseSpend.map(function(d) { return d.totalSpend; }),
                  backgroundColor: [
                    'rgba(255, 99, 132, 0.6)',
                    'rgba(54, 162, 235, 0.6)',
                    'rgba(255, 206, 86, 0.6)',
                    'rgba(75, 192, 192, 0.6)',
                    'rgba(153, 102, 255, 0.6)',
                    'rgba(255, 159, 64, 0.6)',
                    'rgba(199, 199, 199, 0.6)',
                    'rgba(83, 102, 255, 0.6)',
                    'rgba(255, 99, 255, 0.6)'
                  ]
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem, data) {
                      var label = data.labels[tooltipItem.index];
                      var value = data.datasets[0].data[tooltipItem.index];
                      return label + ': $' + value.toLocaleString();
                    }
                  }
                }
              }
            };

            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
            console.error('Analytics load error:', error);
          });
      }

      loadAnalytics();
    }]);
})();