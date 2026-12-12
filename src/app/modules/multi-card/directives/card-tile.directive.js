(function(){
'use strict';
angular.module('multiCardModule').directive('cardTile',cardTile);
function cardTile(){
return{restrict:'E',scope:{card:'=',onClick:'=',onSelect:'='},template:'<div class="card-tile panel panel-default"><div class="panel-body"><div class="card-header"><h4>{{card.cardType}}</h4><span class="label label-info">{{card.issuer}}</span></div><p><strong>{{card.cardNumber}}</strong></p><p>Available: <strong>{{card.availableCredit|currency}}</strong></p><p>Limit: {{card.creditLimit|currency}}</p><p>Utilization: <span class="badge">{{card.utilizationRate}}%</span></p><div class="card-actions"><button class="btn btn-primary btn-sm" ng-click="viewDetail()">View Details</button><button class="btn btn-default btn-sm" ng-click="selectCard()">Select</button></div></div></div>',link:function(scope,element,attrs){
scope.viewDetail=function(){
if(scope.onClick){
scope.onClick(scope.card.cardId);
}
};
scope.selectCard=function(){
if(scope.onSelect){
scope.onSelect(scope.card);
}
};
}};
}
})();