(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', 'transactionService', 'dataAggregationService',
      function($scope, transactionService, dataAggregationService) {
        var vm = this;
        vm.transactions = [];
        vm.categoryData = null;
        vm.monthlyData = null;
        vm.cardData = null;
        vm.loading = true;
        vm.error = null;
        vm.filterCriteria = {
          startDate: null,
          endDate: null,
          selectedCards: []
        };
        function init() {
          loadAnalytics();
        }
        function loadAnalytics() {
          vm.loading = true;
          transactionService.getTransactions()
            .then(function(transactions) {
              vm.transactions = transactions;
              processAnalytics(transactions);
              vm.loading = false;
              vm.error = null;
            })
            .catch(function(error) {
              vm.error = 'Failed to load analytics data.';
              vm.loading = false;
            });
        }
        function processAnalytics(transactions) {
          var filteredTxns = filterTransactions(transactions);
          vm.categoryData = prepareCategoryChartData(dataAggregationService.aggregateByCategory(filteredTxns));
          vm.monthlyData = prepareMonthlyChartData(dataAggregationService.aggregateByMonth(filteredTxns));
          vm.cardData = prepareCardChartData(dataAggregationService.aggregateByCard(filteredTxns));
        }
        function filterTransactions(transactions) {
          return transactions.filter(function(txn) {
            var matchDate = true;
            var matchCard = true;
            if (vm.filterCriteria.startDate) {
              matchDate = matchDate && new Date(txn.date) >= new Date(vm.filterCriteria.startDate);
            }
            if (vm.filterCriteria.endDate) {
              matchDate = matchDate && new Date(txn.date) <= new Date(vm.filterCriteria.endDate);
            }
            if (vm.filterCriteria.selectedCards.length > 0) {
              matchCard = vm.filterCriteria.selectedCards.indexOf(txn.cardId) !== -1;
            }
            return matchDate && matchCard;
          });
        }
        function prepareCategoryChartData(categorySpending) {
          return {
            labels: categorySpending.map(function(c) { return c.category; }),
            data: categorySpending.map(function(c) { return c.totalAmount; }),
            percentages: categorySpending.map(function(c) { return c.percentage; }),
            type: 'pie'
          };
        }
        function prepareMonthlyChartData(monthlyTrends) {
          return {
            labels: monthlyTrends.map(function(m) { return m.month + ' ' + m.year; }),
            data: monthlyTrends.map(function(m) { return m.totalSpend; }),
            type: 'line'
          };
        }
        function prepareCardChartData(cardSpending) {
          return {
            labels: cardSpending.map(function(c) { return c.cardName; }),
            data: cardSpending.map(function(c) { return c.totalSpend; }),
            type: 'bar'
          };
        }
        vm.applyFilter = function() {
          processAnalytics(vm.transactions);
        };
        vm.clearFilter = function() {
          vm.filterCriteria = {
            startDate: null,
            endDate: null,
            selectedCards: []
          };
          processAnalytics(vm.transactions);
        };
        $scope.$watchGroup([
          'vm.filterCriteria.startDate',
          'vm.filterCriteria.endDate'
        ], function(newValues, oldValues) {
          if (newValues !== oldValues && !vm.loading) {
            vm.applyFilter();
          }
        });
        init();
      }
    ]);
})();