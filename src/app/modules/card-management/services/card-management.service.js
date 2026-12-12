(function(){
'use strict';
angular.module('cardManagement').service('CardManagementService',CardManagementService);
CardManagementService.$inject=[];
function CardManagementService(){
var selectedCardId=null;
this.selectCard=function(cardId){
selectedCardId=cardId;
};
this.getSelectedCardId=function(){
return selectedCardId;
};
}
})();