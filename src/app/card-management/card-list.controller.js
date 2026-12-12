(function() {
  'use strict';
  angular.module('creditCard.cardManagement')
    .controller('CardListController', CardListController);
  CardListController.$inject = ['CreditCardDataService', 'UserProfileService', '$scope'];
  function CardListController(CreditCardDataService, UserProfileService, $scope) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.loading = true;
    vm.error = null;
    vm.selectCard = selectCard;
    init();
    function init() {
      UserProfileService.getUserProfile().then(function(profile) {
        return CreditCardDataService.getCardsByIds(profile.cardIds);
      }).then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
        if (cards.length > 0) {
          selectCard(cards[0]);
        }
      }).catch(function(err) {
        vm.error = 'Failed to load credit cards';
        vm.loading = false;
      });
    }
    function selectCard(card) {
      vm.selectedCard = card;
      CreditCardDataService.getCardSpendAnalysis(card.cardId).then(function(analysis) {
        vm.selectedCard.spendAnalysis = analysis;
      });
    }
  }
})();