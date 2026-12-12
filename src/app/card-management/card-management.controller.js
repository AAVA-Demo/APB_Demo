(function() {
  'use strict';
  angular.module('ccManagementModule').controller('CardManagementController', ['$scope', '$q', 'CardManagementService', 'CardAnalyticsService', 'UserProfileFactory', function($scope, $q, CardManagementService, CardAnalyticsService, UserProfileFactory) {
    var vm = this;
    vm.loading = true;
    vm.error = null;
    vm.userProfile = null;
    vm.selectedCard = null;
    vm.cardDetails = null;
    vm.cardAnalytics = null;
    vm.init = function() {
      UserProfileFactory.getUserCards().then(function(profile) {
        vm.userProfile = profile;
        if (profile.cards && profile.cards.length > 0) {
          vm.selectedCard = profile.cards[0];
          vm.loadCardData(vm.selectedCard.cardId);
        } else {
          vm.loading = false;
        }
      }).catch(function(error) {
        vm.error = 'Failed to load user profile';
        vm.loading = false;
      });
    };
    vm.onCardSelect = function(card) {
      vm.selectedCard = card;
      vm.loadCardData(card.cardId);
    };
    vm.loadCardData = function(cardId) {
      vm.loading = true;
      $q.all([
        CardManagementService.getCardDetails(cardId),
        CardAnalyticsService.getCardSpendAnalysis(cardId)
      ]).then(function(results) {
        vm.cardDetails = results[0];
        vm.cardAnalytics = results[1];
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load card data';
        vm.loading = false;
      });
    };
    vm.init();
  }]);
})();