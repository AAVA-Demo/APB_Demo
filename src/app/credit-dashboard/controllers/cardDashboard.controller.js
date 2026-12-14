(function() {
  'use strict';
  angular.module('creditDashboard')
    .controller('CardDashboardController', ['$scope', 'UserAccountService', 'CardApiService', 'KpiAggregationService', function($scope, UserAccountService, CardApiService, KpiAggregationService) {
      var vm = this;
      vm.cards = [];
      vm.kpiSummary = {};
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        vm.loading = true;
        vm.error = null;
        UserAccountService.getCurrentUser()
          .then(function(user) {
            return UserAccountService.getUserCards(user.userId);
          })
          .then(function(userCards) {
            if (!userCards || userCards.length === 0) {
              vm.cards = [];
              vm.kpiSummary = KpiAggregationService.computeKpi([], []);
              vm.loading = false;
              return;
            }
            var cardIds = userCards.map(function(c) { return c.cardId; });
            return CardApiService.getCardData(cardIds)
              .then(function(cards) {
                vm.cards = cards;
                return CardApiService.getTransactions(cardIds);
              })
              .then(function(transactions) {
                vm.kpiSummary = KpiAggregationService.computeKpi(vm.cards, transactions);
                vm.loading = false;
              });
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
            console.error('Dashboard initialization error:', error);
          });
      };
      vm.init();
    }]);
})();