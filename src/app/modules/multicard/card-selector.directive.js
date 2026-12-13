(function(){
'use strict';
angular.module('app.multicard').directive('cardSelector',cardSelector);
cardSelector.$inject=[];
function cardSelector(){
return{restrict:'E',scope:{cards:'=',selectedCardId:'=',onSelect:'&'},template:'<div class="card-selector"><div class="card-list"><div ng-repeat="card in cards track by card.cardId" class="card-item" ng-class="{active:card.cardId===selectedCardId}" ng-click="selectCard(card.cardId)"><div class="card-icon"><i class="fa fa-credit-card"></i></div><div class="card-info"><h6>{{card.cardType}}</h6><p class="text-muted mb-0">{{card.cardNumber}}</p></div></div></div></div>',link:function(scope,element,attrs){
scope.selectCard=function(cardId){
scope.selectedCardId=cardId;
if(scope.onSelect){scope.onSelect({cardId:cardId});}};}};
}
})();