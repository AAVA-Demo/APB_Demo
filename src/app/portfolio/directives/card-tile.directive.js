(function(){
'use strict';
angular.module('portfolioManagement').directive('cardTile',function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="card-tile" ng-click="selectCard()"><div class="card-number">{{card.cardType}} ****{{card.cardNumber.slice(-4)}}</div><div class="card-info">Credit Limit: ${{card.creditLimit|number:2}}</div><div class="card-info">Available: ${{card.availableCredit|number:2}}</div><utilization-bar utilization="card.utilizationPercentage"></utilization-bar></div>',
link:function(scope){
scope.selectCard=function(){
if(scope.onSelect){
scope.onSelect({cardId:scope.card.cardId});
}
};
}
};
});
})();