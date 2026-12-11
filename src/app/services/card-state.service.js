(function(){
'use strict';
angular.module('creditCardApp').service('CardStateService',[function(){
var service=this;
var selectedCard=null;
service.setSelectedCard=function(card){
selectedCard=card;
};
service.getSelectedCard=function(){
return selectedCard;
};
service.clearSelectedCard=function(){
selectedCard=null;
};
}]);
})();