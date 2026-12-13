(function(){
'use strict';
angular.module('cardManagement').service('CardSelectionService',[function(){
var selectedCard=null;
this.setSelectedCard=function(cardId){
selectedCard=cardId;
};
this.getSelectedCard=function(){
return selectedCard;
};
this.clearSelection=function(){
selectedCard=null;
};
}]);
})();