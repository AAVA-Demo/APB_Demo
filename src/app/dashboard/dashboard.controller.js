(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['$scope', 'KpiDataService', 'DataRefreshFactory', 'CardDataService', function($scope, KpiDataService, DataRefreshFactory, CardDataService) {
      const vm = this;
      vm.kpiData = {};
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        vm.loadKpiData();
        vm.loadCards();
        DataRefreshFactory.startRefresh(function(data) {
          vm.kpiData = data;
          $scope.$apply();
        }, 300000);
      };
      vm.loadKpiData = function() {
        KpiDataService.getMockKpiData()
          .then(function(data) {
            vm.kpiData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load KPI data';
            vm.loading = false;
          });
      };
      vm.loadCards = function() {
        CardDataService.getMockCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.calculateAggregates();
          })
          .catch(function(error) {
            console.error('Failed to load cards:', error);
          });
      };
      vm.calculateAggregates = function() {
        vm.aggregates = {
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstanding: 0
        };
        vm.cards.forEach(function(card) {
          vm.aggregates.totalCreditLimit += card.creditLimit;
          vm.aggregates.totalAvailableCredit += card.availableCredit;
          vm.aggregates.totalOutstanding += card.outstandingBalance;
        });
      };
      $scope.$on('$destroy', function() {
        DataRefreshFactory.stopRefresh();
      });
      vm.init();
    }]);
})();