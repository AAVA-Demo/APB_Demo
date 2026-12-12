(function() {
  'use strict';
  angular.module('cardManagementModule')
    .controller('CardListController', ['$scope', '$location', 'UserProfileService', 'CardDataService', 'AuthenticationService', function($scope, $location, UserProfileService, CardDataService, AuthenticationService) {
      var vm = this;
      vm.userProfile = null;
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        AuthenticationService.authenticateUser()
          .then(function(authData) {
            vm.user = authData.user;
            return UserProfileService.getUserCards(vm.user.userId);
          })
          .then(function(profile) {
            vm.userProfile = profile;
            CardDataService.cacheCards(profile.cards);
            if (profile.selectedCardId) {
              vm.selectedCard = profile.cards.find(function(c) { return c.cardId === profile.selectedCardId; });
            }
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load cards';
            vm.loading = false;
          });
      };
      vm.selectCard = function(card) {
        vm.selectedCard = card;
        vm.userProfile.selectedCardId = card.cardId;
        $scope.$broadcast('cardSelected', card);
      };
      vm.viewDetails = function(cardId) {
        $location.path('/cards/' + cardId);
      };
      vm.compareCards = function() {
        $location.path('/cards/compare');
      };
      vm.init();
    }]);
})();