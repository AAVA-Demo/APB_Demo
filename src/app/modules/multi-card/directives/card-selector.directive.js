(function(){
'use strict';
angular.module('creditCardApp.multiCard').directive('cardSelector',[function(){
return{
restrict:'E',
scope:{cards:'=',selectedCardId:'=',onSelect:'&'},
template:'<div><div ng-repeat="card in cards" class="card-item" ng-class="{active:card.cardId===selectedCardId}" ng-click="selectCard(card.cardId)"><strong>{{card.cardType}} {{card.cardNumber}}</strong><br><small>{{card.issuer}}</small></div></div>',
link:function(scope){
scope.selectCard=function(cardId){
scope.selectedCardId=cardId;
scope.onSelect({cardId:cardId});
};
}
};
}]);
})();