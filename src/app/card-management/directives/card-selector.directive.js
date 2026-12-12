(function(){
'use strict';
angular.module('app.cardManagement').directive('cardSelector',[function(){
return{
restrict:'E',
scope:{cards:'=',onSelect:'&'},
template:'<div class="card-selector"><div ng-repeat="card in cards" class="card-item" ng-click="selectCard(card)"><div class="card-number">{{card.cardNumber}}</div><div class="card-type">{{card.cardType}}</div><div>Limit: {{card.cardLimit|currency:"₹":0}}</div><div>Available: {{card.availableCredit|currency:"₹":0}}</div></div></div>',
link:function(scope,element,attrs){
scope.selectCard=function(card){
if(scope.onSelect){scope.onSelect({card:card});}
};
}
};
}]);
})();