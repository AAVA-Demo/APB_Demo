(function(){
'use strict';
angular.module('cardManagement.module').directive('cardTile',function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="card-tile" ng-click="selectCard()"><div class="card-number">{{card.cardType}} {{card.cardNumber}}</div><div class="card-type">{{card.cardHolderName}}</div><div class="card-limit"><strong>Credit Limit:</strong> ₹{{card.creditLimit | number:0}}<br><strong>Available:</strong> ₹{{card.availableCredit | number:2}}<br><strong>Utilization:</strong> {{card.utilizationRate}}%<br><strong>Status:</strong> <span ng-class="{\"text-success\":card.status===\"Active\",\"text-danger\":card.status!==\"Active\"}">{{card.status}}</span></div></div>',
link:function(scope,element,attrs){
scope.selectCard=function(){
if(scope.onSelect){
scope.onSelect({cardId:scope.card.cardId});
}
};
}
};
});
})();