(function(){
'use strict';
angular.module('app.cardManagement').directive('cardListView',[function(){
return{
restrict:'E',
scope:{
cards:'=',
selectedCard:'=',
onSelect:'&'
},
template:'<div>'+
'<div ng-repeat="card in cards track by card.cardId" class="card-item" ng-class="{selected:card.cardId===selectedCard.cardId}" ng-click="selectCard(card)">'+
'<div><strong>{{card.cardType}}</strong></div>'+
'<div class="card-number">{{card.cardNumber}}</div>'+
'<div class="text-muted"><small>Limit: ₹{{card.creditLimit | number:0}}</small></div>'+
'<div class="text-muted"><small>Balance: ₹{{card.currentBalance | number:0}}</small></div>'+
'<div class="text-success"><small>Available: ₹{{card.availableCredit | number:0}}</small></div>'+
'</div>'+
'</div>',
link:function(scope,element,attrs){
scope.selectCard=function(card){
scope.onSelect({card:card});
};
}
};
}]);
})();