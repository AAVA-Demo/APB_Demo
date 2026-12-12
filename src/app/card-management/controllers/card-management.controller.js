(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardManagementController', ['$scope', '$routeParams', '$location', 'CardDataService', 'store', 'NotificationService', function($scope, $routeParams, $location, CardDataService, store, NotificationService) {
      const vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.loading = true;
      vm.init = function() {
        const cachedCards = store.get('userCards');
        if (cachedCards && cachedCards.length > 0) {
          vm.cards = cachedCards;
          vm.loading = false;
          if ($routeParams.cardId) {
            vm.selectCardById($routeParams.cardId);
          }
        } else {
          vm.loadCards();
        }
      };
      vm.loadCards = function() {
        vm.loading = true;
        CardDataService.getAllCards()
          .then(function(response) {
            vm.cards = response.cards;
            store.set('userCards', vm.cards);
            vm.loading = false;
            if ($routeParams.cardId) {
              vm.selectCardById($routeParams.cardId);
            }
          })
          .catch(function(error) {
            NotificationService.showError('Failed to load cards');
            vm.loading = false;
          });
      };
      vm.selectCard = function(card) {
        vm.selectedCard = card;
        $location.path('/cards/' + card.cardId);
      };
      vm.selectCardById = function(cardId) {
        const card = vm.cards.find(function(c) { return c.cardId === cardId; });
        if (card) {
          vm.selectedCard = card;
        } else {
          CardDataService.getCardById(cardId)
            .then(function(data) {
              vm.selectedCard = data;
            })
            .catch(function(error) {
              NotificationService.showError('Card not found');
              $location.path('/cards');
            });
        }
      };
      vm.backToList = function() {
        vm.selectedCard = null;
        $location.path('/cards');
      };
      vm.init();
    }]);
})();