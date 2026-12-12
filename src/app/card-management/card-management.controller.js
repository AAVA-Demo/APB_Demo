(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardManagementController', ['$scope', 'CardManagementService', 'DashboardKpiService', function($scope, CardManagementService, DashboardKpiService) {
      const vm = this;
      vm.userCards = [];
      vm.filteredCards = [];
      vm.loading = true;
      vm.error = null;
      vm.userId = 'user123';
      vm.filters = {
        cardType: '',
        issuer: '',
        status: '',
        sortBy: 'cardId'
      };
      vm.aggregatedKpis = {};
      function loadCards() {
        vm.loading = true;
        CardManagementService.getUserCards(vm.userId)
          .then(function(cards) {
            vm.userCards = cards;
            vm.filteredCards = cards;
            vm.aggregatedKpis = DashboardKpiService.calculateAggregatedKpis(cards);
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards. Please try again.';
            vm.loading = false;
          });
      }
      vm.applyFilters = function() {
        vm.filteredCards = vm.userCards.filter(function(card) {
          let match = true;
          if (vm.filters.cardType && card.cardType !== vm.filters.cardType) {
            match = false;
          }
          if (vm.filters.issuer && card.issuer !== vm.filters.issuer) {
            match = false;
          }
          if (vm.filters.status && card.status !== vm.filters.status) {
            match = false;
          }
          return match;
        });
      };
      vm.selectCard = function(card) {
        vm.selectedCard = card;
      };
      loadCards();
    }]);
})();