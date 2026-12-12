(function() {
  'use strict';
  angular.module('app.cards')
    .controller('CardManagementController', ['CardManagementService', 'UserProfileService', '$scope', '$routeParams', '$location', function(CardManagementService, UserProfileService, $scope, $routeParams, $location) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.cardSpendAnalysis = null;
      vm.loading = true;
      vm.error = null;
      vm.isDetailView = !!$routeParams.cardId;
      function loadCards() {
        vm.loading = true;
        vm.error = null;
        UserProfileService.getUserProfile().then(function(profile) {
          return CardManagementService.getAllCards(profile.cardIds);
        }).then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
          if (vm.isDetailView) {
            loadCardDetail($routeParams.cardId);
          }
        }).catch(function(err) {
          vm.error = 'Failed to load credit cards. Please try again.';
          vm.loading = false;
        });
      }
      function loadCardDetail(cardId) {
        CardManagementService.getCardById(cardId).then(function(card) {
          vm.selectedCard = card;
          return CardManagementService.getCardSpendAnalysis(cardId);
        }).then(function(analysis) {
          vm.cardSpendAnalysis = analysis;
        }).catch(function(err) {
          vm.error = 'Failed to load card details.';
        });
      }
      vm.selectCard = function(cardId) {
        $location.path('/cards/' + cardId);
      };
      vm.backToList = function() {
        $location.path('/cards');
      };
      loadCards();
    }]);
})();