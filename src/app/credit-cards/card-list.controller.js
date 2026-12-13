(function() {
  'use strict';
  angular.module('creditCardApp.creditCards')
    .controller('CardListController', ['$location', 'authService', 'cardManagementService', function($location, authService, cardManagementService) {
      var vm = this;
      vm.cards = [];
      vm.filteredCards = [];
      vm.loading = true;
      vm.error = null;
      vm.searchText = '';
      vm.filterCards = filterCards;
      vm.viewCardDetail = viewCardDetail;
      function init() {
        authService.validateSession().then(function(session) {
          vm.userId = session.userId;
          loadCards();
        }).catch(function(error) {
          vm.error = 'Session validation failed';
          vm.loading = false;
        });
      }
      function loadCards() {
        cardManagementService.getAllCards(vm.userId).then(function(cards) {
          vm.cards = cards;
          vm.filteredCards = cards;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load credit cards';
          vm.loading = false;
        });
      }
      function filterCards() {
        if (!vm.searchText) {
          vm.filteredCards = vm.cards;
        } else {
          vm.filteredCards = vm.cards.filter(function(card) {
            return card.cardName.toLowerCase().includes(vm.searchText.toLowerCase()) ||
                   card.cardType.toLowerCase().includes(vm.searchText.toLowerCase());
          });
        }
      }
      function viewCardDetail(cardId) {
        $location.path('/cards/' + cardId);
      }
      init();
    }]);
})();