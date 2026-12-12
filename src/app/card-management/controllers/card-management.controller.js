(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardManagementController', ['$scope', '$filter', 'CardManagementService', 'UserProfileService', CardManagementController]);
  function CardManagementController($scope, $filter, CardManagementService, UserProfileService) {
    var vm = this;
    vm.cardList = [];
    vm.selectedCard = null;
    vm.loading = false;
    vm.error = null;
    vm.filterStatus = 'all';
    vm.init = function() {
      vm.loading = true;
      UserProfileService.getUserProfile()
        .then(function(profile) {
          return CardManagementService.loadAllCards(profile.userId || 'user123');
        })
        .then(function(cardList) {
          vm.cardList = cardList.cards || [];
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load cards. Please try again.';
          vm.loading = false;
        });
    };
    vm.selectCard = function(cardId) {
      vm.loading = true;
      CardManagementService.getCardDetails(cardId)
        .then(function(cardDetail) {
          vm.selectedCard = cardDetail;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load card details.';
          vm.loading = false;
        });
    };
    vm.clearSelection = function() {
      vm.selectedCard = null;
    };
    vm.getFilteredCards = function() {
      if (vm.filterStatus === 'all') {
        return vm.cardList;
      }
      return $filter('filter')(vm.cardList, {status: vm.filterStatus});
    };
    vm.init();
  }
})();