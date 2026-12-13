(function(){
'use strict';
angular.module('creditCardApp').directive('cardTile',[function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&',selected:'='},
template:'<div class="card-tile" ng-class="{selected:selected}" ng-click="selectCard()"><h4>{{card.cardType}} {{card.cardNumber}}</h4><div class="card-info"><strong>Issuer:</strong> {{card.issuer}}</div><div class="card-info"><strong>Credit Limit:</strong> {{card.creditLimit|currency}}</div><div class="card-info"><strong>Available:</strong> {{card.availableCredit|currency}}</div><div class="card-info"><strong>Outstanding:</strong> {{card.outstandingAmount|currency}}</div></div>',
link:function(scope,element,attrs){
scope.selectCard=function(){
scope.onSelect({card:scope.card});
};
}
};
}]);
})();