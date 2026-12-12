(function() {
  'use strict';
  angular.module('creditCard.cardManagement')
    .controller('CardManagementController', CardManagementController);
  CardManagementController.$inject = ['CreditCardDataService', 'UserProfileService', '$scope'];
  function CardManagementController(CreditCardDataService, UserProfileService, $scope) {
    var vm = this;
    vm.selectedCardState = null;
    vm.updateSelectedCard = function(card) {
      vm.selectedCardState = card;
    };
  }
})();