(function(){
'use strict';
angular.module('creditCardModule').directive('cardItem',[function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&',isSelected:'='},
template:'<div class="card-item" ng-class="{selected:isSelected}" ng-click="selectCard()"><div class="card-type">{{card.cardType}}</div><div class="card-number">{{card.cardNumber}}</div><div class="card-holder">{{card.cardHolderName}}</div><div class="card-balance">Balance: {{card.balance|currency}}</div><div class="card-limit">Credit Limit: {{card.creditLimit|currency}}</div><div class="card-available">Available: {{card.availableCredit|currency}}</div><div class="card-expiry">Expires: {{card.expiryDate}}</div></div>',
link:function(scope,element,attrs){
scope.selectCard=function(){
scope.onSelect({cardId:scope.card.cardId});
};
}
};
}]);
})();