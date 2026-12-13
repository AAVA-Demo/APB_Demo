(function() {
  'use strict';
  angular.module('cardManagement').controller('CardListController', ['creditCardService', 'userProfileService', '$scope', '$state', function(creditCardService, userProfileService, $scope, $state) {
    var vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.viewCardDetail = function(cardId) {
      $state.go('cardDetail', { cardId: cardId });
    };
    creditCardService.getUserCards('user123').then(function(cards) {
      vm.cards = cards;
      vm.loading = false;
    }).catch(function(err) {
      vm.error = 'Failed to load credit cards';
      vm.loading = false;
    });
  }]);
  angular.module('cardManagement').controller('CardListController').$inject = ['creditCardService', 'userProfileService', '$scope', '$state'];
})();