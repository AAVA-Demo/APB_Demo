(function() {
  'use strict';
  angular.module('creditCardApp').service('cardSelectionService', ['$rootScope', function($rootScope) {
    let activeCard = null;
    this.setActiveCard = function(cardId) {
      activeCard = cardId;
      $rootScope.$broadcast('cardChanged', cardId);
    };
    this.getActiveCard = function() {
      return activeCard;
    };
    this.clearActiveCard = function() {
      activeCard = null;
    };
  }]);
})();