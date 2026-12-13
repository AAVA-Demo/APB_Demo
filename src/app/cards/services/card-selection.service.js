(function() {
  'use strict';
  angular.module('creditCardApp.cards').service('CardSelectionService', ['$rootScope', function($rootScope) {
    let activeCardId = null;
    this.setActiveCard = function(cardId) {
      activeCardId = cardId;
      $rootScope.$broadcast('cardSelected', cardId);
    };
    this.getActiveCard = function() {
      return activeCardId;
    };
  }]);
})();