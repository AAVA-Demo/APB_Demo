(function() {
  'use strict';
  angular.module('cardManagement').controller('CardListController', ['CardDataFactory', '$scope', function(CardDataFactory, $scope) {
    var vm = this;
    vm.cards = [];
    function init() {
      CardDataFactory.fetchUserCards('user123').then(function(cards) {
        vm.cards = cards;
      });
    }
    init();
  }]);
})();