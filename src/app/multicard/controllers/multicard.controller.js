(function() {
  'use strict';
  angular.module('app.multicard').controller('MultiCardController', ['MultiCardService', 'UserProfileService', 'AuthService', '$scope', function(MultiCardService, UserProfileService, AuthService, $scope) {
    var vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    function init() {
      var userId = AuthService.getUserId();
      vm.loading = true;
      MultiCardService.loadAllCards(userId).then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load cards';
        vm.loading = false;
      });
    }
    init();
  }]);
})();