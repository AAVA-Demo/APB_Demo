(function(){
'use strict';
angular.module('multiCardModule').directive('cardList',function(){
return{
restrict:'E',
scope:{cards:'=',selectedCard:'=',onSelect:'&'},
template:'<div class="card-item" ng-repeat="card in cards track by card.cardId" ng-class="{selected:card.cardId===selectedCard.cardId}" ng-click="selectCard(card.cardId)"><div class="row"><div class="col-xs-8"><strong>{{card.cardType}} ****{{card.lastFourDigits}}</strong><br><small>{{card.holderName}}</small></div><div class="col-xs-4 text-right"><span class="status-badge" ng-class="getStatusClass(card.status)">{{card.status}}</span><br><small>Limit: ${{card.creditLimit}}</small></div></div></div>',
link:function(scope,element,attrs){
scope.selectCard=function(cardId){scope.onSelect({cardId:cardId});};
scope.getStatusClass=function(status){
if(!status)return 'status-inactive';
var s=status.toLowerCase();
if(s==='active')return 'status-active';
if(s==='blocked')return 'status-blocked';
return 'status-inactive';
};
}
};
});
})();