(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardManagementController', ['CardRepositoryFactory', 'AuthService', '$scope', '$location', function(CardRepositoryFactory, AuthService, $scope, $location) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.totalCards = 0;
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        AuthService.validateUser()
          .then(function(authData) {
            var userId = AuthService.getUserId();
            return CardRepositoryFactory.getUserCards({userId: userId}).$promise;
          })
          .then(function(cards) {
            vm.cards = cards;
            vm.totalCards = cards.length;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load cards. Please try again.';
            vm.loading = false;
          });
      };
      vm.selectCard = function(card) {
        vm.selectedCard = card;
        $location.path('/cards/' + card.cardId);
      };
      vm.compareCards = function() {
        vm.showComparison = !vm.showComparison;
      };
      vm.init();
    }]);
})();