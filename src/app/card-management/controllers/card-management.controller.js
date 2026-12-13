(function() {
  'use strict';
  angular.module('cardManagement.module')
    .controller('CardManagementController', ['$scope', '$stateParams', 'CardManagementService', 'toastr', CardManagementController]);
  function CardManagementController($scope, $stateParams, CardManagementService, toastr) {
    const vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.loading = true;
    vm.selectedCards = [];
    vm.init = function() {
      if ($stateParams.cardId) {
        CardManagementService.getCardById($stateParams.cardId).then(function(card) {
          vm.selectedCard = card;
          vm.loading = false;
        }).catch(function(error) {
          toastr.error('Failed to load card details');
          vm.loading = false;
        });
      } else {
        CardManagementService.getAllCards().then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        }).catch(function(error) {
          toastr.error('Failed to load cards');
          vm.loading = false;
        });
      }
    };
    vm.toggleCardSelection = function(card) {
      const index = vm.selectedCards.indexOf(card.cardId);
      if (index > -1) {
        vm.selectedCards.splice(index, 1);
      } else {
        vm.selectedCards.push(card.cardId);
      }
    };
    vm.isCardSelected = function(cardId) {
      return vm.selectedCards.indexOf(cardId) > -1;
    };
    vm.updateNickname = function(cardId, nickname) {
      CardManagementService.updateCardMetadata(cardId, { nickname: nickname }).then(function() {
        toastr.success('Nickname updated successfully');
      }).catch(function(error) {
        toastr.error('Failed to update nickname');
      });
    };
    vm.init();
  }
})();