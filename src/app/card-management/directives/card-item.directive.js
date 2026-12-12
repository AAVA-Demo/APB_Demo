(function(){
'use strict';
angular.module('creditCardManagementModule').directive('cardItem',function(){
return{
restrict:'E',scope:{card:'=',onSelect:'&'},template:'<div class="card-item" ng-click="selectCard()"><div class="card-type">{{card.cardType}}</div><div class="card-number">{{card.cardNumber}}</div><div class="card-stats"><div class="stat"><div class="stat-label">Credit Limit</div><div class="stat-value">${{card.creditLimit|number:0}}</div></div><div class="stat"><div class="stat-label">Balance</div><div class="stat-value">${{card.currentBalance|number:2}}</div></div><div class="stat"><div class="stat-label">Available</div><div class="stat-value">${{card.availableCredit|number:0}}</div></div></div></div>',link:function(scope){
scope.selectCard=function(){
if(scope.onSelect){
scope.onSelect({cardId:scope.card.cardId});
}
};
}
};
});
})();