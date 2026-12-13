(function(){
'use strict';
angular.module('creditCardApp').directive('cardList',function(){
return{
restrict:'E',
scope:{cards:'=',onSelect:'&'},
template:'<div><div class="card-item" ng-repeat="card in cards track by card.cardId" ng-click="selectCard(card)"><div class="card-number">{{card.cardNumber}}</div><div class="card-detail"><strong>{{card.cardType}}</strong></div><div class="card-detail">Limit: {{card.creditLimit | currency}}</div><div class="card-detail">Balance: {{card.outstandingBalance | currency}}</div></div></div>',
link:function(scope){
scope.selectCard=function(card){
scope.onSelect({card:card});
};
}
};
});
})();