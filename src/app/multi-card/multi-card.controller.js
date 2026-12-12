(function() {
  'use strict';
  angular.module('creditCard.multiCard')
    .controller('MultiCardController', ['$scope', 'AuthService', 'UserProfileService', 'CardAnalyticsService', function($scope, AuthService, UserProfileService, CardAnalyticsService) {
      var vm = this;
      vm.cards = [];
      vm.filteredCards = [];
      vm.loading = true;
      vm.selectedCard = null;
      vm.filterCriteria = { status: 'All', sortBy: 'cardNumber' };
      vm.loadCards = function() {
        vm.loading = true;
        AuthService.getCurrentUser().then(function(user) {
          return UserProfileService.getUserCards(user.userId);
        }).then(function(cards) {
          vm.cards = CardAnalyticsService.calculateMetrics(cards);
          vm.applyFilter();
          vm.loading = false;
          $scope.$apply();
        }).catch(function(error) {
          vm.loading = false;
          console.error('Error loading cards:', error);
          $scope.$apply();
        });
      };
      vm.applyFilter = function() {
        vm.filteredCards = vm.cards.filter(function(card) {
          if (vm.filterCriteria.status !== 'All' && card.status !== vm.filterCriteria.status) {
            return false;
          }
          return true;
        });
        if (vm.filterCriteria.sortBy === 'creditLimit') {
          vm.filteredCards.sort(function(a, b) { return b.creditLimit - a.creditLimit; });
        } else if (vm.filterCriteria.sortBy === 'utilization') {
          vm.filteredCards.sort(function(a, b) { return b.utilizationPercent - a.utilizationPercent; });
        }
      };
      vm.selectCard = function(card) {
        vm.selectedCard = card;
      };
      vm.loadCards();
    }]);
})();