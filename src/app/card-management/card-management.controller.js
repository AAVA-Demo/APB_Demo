(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardManagementController', ['$scope', '$location', 'CreditCardService', 'AuthService', function($scope, $location, CreditCardService, AuthService) {
      var vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      function init() {
        AuthService.validateSession().then(function(token) {
          return CreditCardService.getAllCards();
        }).then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load cards';
          vm.loading = false;
        });
      }
      vm.viewCardDetail = function(cardId) {
        $location.path('/cards/' + cardId);
      };
      init();
    }]);
})();