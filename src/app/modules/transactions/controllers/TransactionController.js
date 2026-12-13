(function() {
  'use strict';
  angular.module('transactionManagement')
    .controller('TransactionController', ['$scope', 'TransactionRepositoryService', 'TrendAnalysisFactory', 'CardAggregationService', 'NotificationService', function($scope, TransactionRepositoryService, TrendAnalysisFactory, CardAggregationService, NotificationService) {
      var vm = this;
      vm.transactions = [];
      vm.trends = [];
      vm.cardSummary = [];
      vm.chartData = null;
      vm.loading = true;
      vm.filters = {};
      vm.init = function() {
        vm.loadTransactions();
      };
      vm.loadTransactions = function() {
        vm.loading = true;
        TransactionRepositoryService.getTransactions(vm.filters)
          .then(function(transactions) {
            vm.transactions = transactions;
            vm.trends = TrendAnalysisFactory.calculateMonthlyTrends(transactions);
            vm.cardSummary = CardAggregationService.aggregateByCard(transactions);
            vm.prepareTrendChart();
            vm.loading = false;
          })
          .catch(function(error) {
            NotificationService.error('Failed to load transactions');
            vm.loading = false;
          });
      };
      vm.prepareTrendChart = function() {
        var labels = [];
        var data = [];
        vm.trends.forEach(function(trend) {
          labels.push(trend.month + ' ' + trend.year);
          data.push(trend.totalSpend);
        });
        vm.chartData = {
          labels: labels,
          datasets: [{
            label: 'Monthly Spend',
            data: data,
            borderColor: '#36A2EB',
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            fill: true
          }]
        };
      };
      vm.applyFilters = function() {
        vm.loadTransactions();
      };
      vm.clearFilters = function() {
        vm.filters = {};
        vm.loadTransactions();
      };
      vm.init();
    }]);
})();