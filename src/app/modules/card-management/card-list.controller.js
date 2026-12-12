(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardListController', ['$scope', 'UserProfileService', 'CardDataService', 'SpendAnalysisService', function($scope, UserProfileService, CardDataService, SpendAnalysisService) {
      const vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      vm.searchText = '';
      vm.filterCards = function(card) {
        if (!vm.searchText) return true;
        const search = vm.searchText.toLowerCase();
        return (card.cardType && card.cardType.toLowerCase().includes(search)) ||
               (card.issuer && card.issuer.toLowerCase().includes(search)) ||
               (card.cardNumber && card.cardNumber.includes(search));
      };
      const loadCards = () => {
        vm.loading = true;
        UserProfileService.getUserProfile()
          .then(profile => {
            return CardDataService.getCards(profile.userId);
          })
          .then(cards => {
            vm.cards = SpendAnalysisService.analyzeCardSpending(cards);
            vm.loading = false;
            vm.error = null;
          })
          .catch(error => {
            vm.error = 'Failed to load card information. Please try again.';
            vm.loading = false;
          });
      };
      loadCards();
    }]);
})();