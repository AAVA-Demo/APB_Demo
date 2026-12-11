(function(){
'use strict';
angular.module('cardManagement.module').directive('cardSwitcher',[function(){
return{
restrict:'E',scope:{cards:'=',onSelect:'&'},template:'<div class="card-switcher"><select ng-model="selectedCard" ng-options="card.cardId as card.cardType for card in cards" ng-change="selectCard()"><option value="">Select a card</option></select></div>',link:function(scope,element,attrs){
scope.selectCard=function(){
if(scope.selectedCard){
scope.onSelect({cardId:scope.selectedCard});
}
};
}
};
}]);})();