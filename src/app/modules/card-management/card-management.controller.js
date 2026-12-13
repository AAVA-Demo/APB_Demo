(function() {
  'use strict';
  angular.module('app.cardManagement')
    .controller('CardManagementController', ['CreditCardDataFactory', 'UserProfileService', 'CardComparisonService', '$scope', function(CreditCardDataFactory, UserProfileService, CardComparisonService, $scope) {
      var vm = this;
      vm.cards = [];
      vm.selectedCards = [];
      vm.comparison = null;
      vm.loading = true;
      vm.error = null;
      vm.filterText = '';
      vm.loadCards = function() {
        vm.loading = true;
        vm.error = null;
        UserProfileService.getUserCards('user-001').then(function(cardIds) {
          return CreditCardDataFactory.fetchCardsBatch(cardIds);
        }).then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load credit cards. Please try again.';
          vm.loading = false;
        });
      };
      vm.toggleCardSelection = function(card) {
        var idx = vm.selectedCards.indexOf(card);
        if (idx > -1) {
          vm.selectedCards.splice(idx, 1);
        } else {
          vm.selectedCards.push(card);
        }
      };
      vm.isCardSelected = function(card) {
        return vm.selectedCards.indexOf(card) > -1;
      };
      vm.compareSelectedCards = function() {
        if (vm.selectedCards.length === 0) {
          vm.error = 'Please select at least one card to compare.';
          return;
        }
        vm.error = null;
        CardComparisonService.compareCards(vm.selectedCards).then(function(result) {
          vm.comparison = result;
        }).catch(function(error) {
          vm.error = 'Failed to compare cards.';
        });
      };
      vm.clearComparison = function() {
        vm.comparison = null;
        vm.selectedCards = [];
      };
      vm.loadCards();
    }]);
})();