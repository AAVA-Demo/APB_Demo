angular.module('creditCardApp').service('CardSelectionService', ['$rootScope', function($rootScope) {
  var selectedCardId = null;

  this.selectCard = function(cardId) {
    selectedCardId = cardId;
    $rootScope.$broadcast('cardSelected', cardId);
  };

  this.getSelectedCardId = function() {
    return selectedCardId;
  };

  this.clearSelection = function() {
    selectedCardId = null;
    $rootScope.$broadcast('cardSelected', null);
  };
}]);