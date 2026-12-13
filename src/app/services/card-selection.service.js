(function(){
'use strict';
angular.module('creditCardApp').service('CardSelectionService',['$rootScope',function($rootScope){
const self=this;
self.selectedCardId=null;
self.selectedCard=null;
self.selectCard=function(cardId,card){
self.selectedCardId=cardId;
self.selectedCard=card;
$rootScope.$broadcast('cardSelected',{cardId:cardId,card:card});
};
self.getSelectedCard=function(){
return self.selectedCard;
};
}]);
})();