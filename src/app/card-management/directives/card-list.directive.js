(function(){
'use strict';
angular.module('creditCard.management').directive('cardList',cardList);
cardList.$inject=['$filter'];
function cardList($filter){
return{
restrict:'E',
scope:{cards:'=',onCardSelect:'&'},
template:'<div><div ng-repeat="card in cards track by card.cardId" class="card-item" ng-click="selectCard(card)"><div class="card-number">{{card.cardType}} - {{card.cardNumber}}</div><div class="card-detail"><strong>Issuer:</strong> {{card.cardIssuer}}</div><div class="card-detail"><strong>Credit Limit:</strong> {{card.creditLimit|currency:"$":0}}</div><div class="card-detail"><strong>Available Credit:</strong> {{card.availableCredit|currency:"$":0}}</div><div class="card-detail"><strong>Outstanding:</strong> {{card.outstandingAmount|currency:"$":0}}</div><div class="card-detail"><strong>Monthly Spend:</strong> {{card.monthlySpend|currency:"$":2}}</div><div class="card-detail"><strong>Status:</strong> <span style="color:green">{{card.status}}</span></div></div></div>',
link:function(scope,element,attrs){
scope.selectCard=function(card){
scope.onCardSelect({card:card});
};
}
};
}
})();