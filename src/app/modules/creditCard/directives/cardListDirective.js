(function(){
'use strict';
angular.module('creditCardModule').directive('cardList',['CardDetailsService',function(CardDetailsService){
return{restrict:'E',scope:{cards:'=',onSelect:'&'},template:'<div class="card-list"><div class="card-item" ng-repeat="card in cards" ng-click="selectCard(card.cardId)"><div class="card-header"><span class="card-type">{{card.cardType}}</span><span class="card-number">{{card.cardNumber}}</span></div><div class="card-body"><div class="card-detail"><label>Card Holder:</label><span>{{card.cardHolderName}}</span></div><div class="card-detail"><label>Credit Limit:</label><span>{{card.creditLimit | customCurrency}}</span></div><div class="card-detail"><label>Available Credit:</label><span>{{card.availableCredit | customCurrency}}</span></div><div class="card-detail"><label>Outstanding Balance:</label><span>{{card.outstandingBalance | customCurrency}}</span></div><div class="card-detail"><label>Monthly Spend:</label><span>{{card.monthlySpend | customCurrency}}</span></div></div></div></div>',link:function(scope,element,attrs){
scope.selectCard=function(cardId){
scope.onSelect({cardId:cardId});
};
}};
}]);
})();