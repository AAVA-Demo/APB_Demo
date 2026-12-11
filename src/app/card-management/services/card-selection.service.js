(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement').service('CardSelectionService', ['$rootScope', function($rootScope) {
    var selectedCardId = null;
    this.selectCard = function(cardId) {
      selectedCardId = cardId;
      $rootScope.$broadcast('card:changed', cardId);
    };
    this.getSelectedCardId = function() {
      return selectedCardId;
    };
  }]);
})();