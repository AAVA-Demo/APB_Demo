(function() {
  'use strict';
  angular.module('creditCard.cardManagement')
    .controller('CardManagementController', CardManagementController);
  CardManagementController.$inject = ['$scope', '$rootScope', 'CardDataService', 'CardSelectionFactory'];
  function CardManagementController($scope, $rootScope, CardDataService, CardSelectionFactory) {
    var vm = this;
    vm.cardList = [];
    vm.loading = true;
    vm.error = null;
    vm.activeCardId = null;
    vm.selectedCard = null;
    vm.init = function() {
      vm.loadCards();
    };
    vm.loadCards = function() {
      var userId = $rootScope.currentUser.userId;
      CardDataService.getMockCards(userId)
        .then(function(data) {
          vm.cardList = data.cards;
          CardSelectionFactory.cacheCards(data.cards);
          vm.loading = false;
          vm.error = null;
          if (vm.cardList.length > 0) {
            vm.selectCard(vm.cardList[0].cardId);
          }
        })
        .catch(function(error) {
          vm.error = 'Failed to load credit cards. Please try again.';
          vm.loading = false;
        });
    };
    vm.selectCard = function(cardId) {
      vm.activeCardId = cardId;
      CardSelectionFactory.setActiveCard(cardId);
      vm.selectedCard = CardSelectionFactory.getCard(cardId);
    };
    vm.isActiveCard = function(cardId) {
      return vm.activeCardId === cardId;
    };
    vm.init();
  }
})();