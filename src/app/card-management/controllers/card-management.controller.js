(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardManagementController', CardManagementController);
  CardManagementController.$inject = ['$scope', 'UserProfileService', 'CardRepositoryService'];
  function CardManagementController($scope, UserProfileService, CardRepositoryService) {
    var vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.filterParams = {cardType: '', status: '', sortBy: 'cardNumber'};
    var refreshInterval = null;
    vm.init = function() {
      UserProfileService.getUserProfile()
        .then(function(profile) {
          return CardRepositoryService.getCardsByIds(profile.registeredCardIds);
        })
        .then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
          refreshInterval = CardRepositoryService.startAutoRefresh(function() {
            vm.refreshCards();
          }, 3000);
        })
        .catch(function(error) {
          vm.error = 'Failed to load credit cards.';
          vm.loading = false;
        });
    };
    vm.refreshCards = function() {
      var cardIds = vm.cards.map(function(card) { return card.cardId; });
      CardRepositoryService.getCardsByIds(cardIds)
        .then(function(cards) {
          vm.cards = cards;
        });
    };
    vm.updateFilter = function() {
    };
    $scope.$on('$destroy', function() {
      CardRepositoryService.stopAutoRefresh();
    });
    vm.init();
  }
})();