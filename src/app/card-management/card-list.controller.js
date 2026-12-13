(function() {
  'use strict';
  angular.module('app.cardManagement')
    .controller('CardListController', ['$scope', '$location', 'CardService', 'UserProfileService', function($scope, $location, CardService, UserProfileService) {
      var vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.filterText = '';
      function loadCards() {
        vm.loading = true;
        UserProfileService.validateUser().then(function(profile) {
          return CardService.getCards(profile.userId);
        }).then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        }).catch(function(err) {
          console.error('Card load error:', err);
          vm.loading = false;
        });
      }
      vm.selectCard = function(cardId) {
        $location.path('/cards/' + cardId);
      };
      vm.filteredCards = function() {
        if (!vm.filterText) return vm.cards;
        var filter = vm.filterText.toLowerCase();
        return vm.cards.filter(function(card) {
          return card.cardType.toLowerCase().indexOf(filter) > -1 ||
                 card.cardHolderName.toLowerCase().indexOf(filter) > -1 ||
                 card.status.toLowerCase().indexOf(filter) > -1;
        });
      };
      loadCards();
    }]);
})();