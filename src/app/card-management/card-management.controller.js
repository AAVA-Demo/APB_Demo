angular.module('cardManagement')
  .controller('CardManagementController', ['$scope', '$state', '$stateParams', 'CardManagementService', 'AuthService', function($scope, $state, $stateParams, CardManagementService, AuthService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.selectedCardSpend = null;
    vm.loading = false;
    vm.error = null;
    vm.init = function() {
      vm.loading = true;
      var userId = AuthService.getUserId();
      CardManagementService.fetchUserCards(userId).then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
        if ($stateParams.cardId) {
          vm.loadCardDetail($stateParams.cardId);
        }
      }).catch(function(error) {
        vm.error = 'Failed to load credit cards. Please try again.';
        vm.loading = false;
      });
    };
    vm.selectCard = function(cardId) {
      $state.go('cardDetail', { cardId: cardId });
    };
    vm.loadCardDetail = function(cardId) {
      vm.loading = true;
      CardManagementService.selectCard(cardId).then(function(result) {
        vm.selectedCard = result.card;
        vm.selectedCardSpend = result.spend;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load card details. Please try again.';
        vm.loading = false;
      });
    };
    vm.backToList = function() {
      $state.go('cards');
    };
    vm.init();
  }]);