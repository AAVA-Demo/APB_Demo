(function() {
  'use strict';
  angular.module('creditCardApp.cards')
    .controller('CardManagementController', ['$scope', '$location', '$routeParams', 'CreditCardService', 'UserAccountService', 'CardIssuerService', function($scope, $location, $routeParams, CreditCardService, UserAccountService, CardIssuerService) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      vm.isDetailView = !!$routeParams.cardId;
      
      function loadCards() {
        vm.loading = true;
        vm.error = null;
        UserAccountService.getMockUserCards()
          .then(function(cardIds) {
            var promises = [];
            CreditCardService.getMockCards()
              .then(function(cards) {
                vm.cards = cards;
                vm.loading = false;
                if (vm.isDetailView && $routeParams.cardId) {
                  vm.selectedCard = vm.cards.find(function(card) {
                    return card.cardId === $routeParams.cardId;
                  });
                  if (vm.selectedCard) {
                    loadIssuerData(vm.selectedCard.issuerName);
                  }
                }
              })
              .catch(function(error) {
                vm.error = 'Failed to load credit cards. Please try again.';
                vm.loading = false;
              });
          })
          .catch(function(error) {
            vm.error = 'Failed to load user account information.';
            vm.loading = false;
          });
      }
      
      function loadIssuerData(issuerName) {
        CardIssuerService.getMockIssuerData(issuerName)
          .then(function(issuerData) {
            if (vm.selectedCard) {
              vm.selectedCard.issuerMetadata = issuerData;
            }
          });
      }
      
      vm.selectCard = function(card) {
        $location.path('/cards/' + card.cardId);
      };
      
      vm.backToList = function() {
        $location.path('/cards');
      };
      
      loadCards();
    }]);
})();