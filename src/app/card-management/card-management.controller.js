(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('CardManagementController', ['$scope', 'CreditCardService', 'UserProfileService', 'AuthService', function($scope, CreditCardService, UserProfileService, AuthService) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      vm.portfolio = {};
      function loadCards() {
        var token = AuthService.getToken();
        if (!token) {
          AuthService.mockLogin();
        }
        UserProfileService.getUserProfile().then(function(profile) {
          return CreditCardService.getAllUserCards(profile.userId);
        }).then(function(cards) {
          vm.cards = cards;
          if (cards.length > 0) {
            vm.selectedCard = cards[0];
          }
          vm.portfolio = {
            totalCards: cards.length,
            totalCreditLimit: cards.reduce(function(sum, c) { return sum + c.creditLimit; }, 0),
            totalAvailableCredit: cards.reduce(function(sum, c) { return sum + c.availableCredit; }, 0)
          };
          vm.loading = false;
          $scope.$apply();
        }).catch(function(error) {
          vm.error = 'Failed to load credit cards';
          vm.loading = false;
          $scope.$apply();
        });
      }
      vm.selectCard = function(card) {
        vm.selectedCard = card;
      };
      loadCards();
    }]);
})();