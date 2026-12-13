(function(){
'use strict';
angular.module('creditCard.management').directive('cardTile',function(){
return{restrict:'E',scope:{card:'=',onSelect:'&'},template:'<div class="card-tile panel" ng-class="{\"panel-success\":card.status===\"Active\",\"panel-warning\":card.status===\"Blocked\",\"panel-danger\":card.status===\"Expired\"}" ng-click="selectCard()"><div class="panel-heading"><h4>{{card.cardType}} - {{card.cardNumber}}</h4></div><div class="panel-body"><p><strong>Holder:</strong> {{card.cardHolderName}}</p><p><strong>Credit Limit:</strong> ${{card.creditLimit|number:2}}</p><p><strong>Available:</strong> ${{card.availableCredit|number:2}}</p><p><strong>Outstanding:</strong> ${{card.outstandingAmount|number:2}}</p><p><strong>Status:</strong> <span class="label" ng-class="{\"label-success\":card.status===\"Active\",\"label-warning\":card.status===\"Blocked\",\"label-danger\":card.status===\"Expired\"}">{{card.status}}</span></p></div></div>',link:function(scope,element,attrs){
scope.selectCard=function(){
if(scope.onSelect){
scope.onSelect({cardId:scope.card.cardId});
}
};
}};
});
})();