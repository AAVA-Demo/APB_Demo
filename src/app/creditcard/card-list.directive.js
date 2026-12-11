(function(){
'use strict';
angular.module('creditCardApp').directive('cardList',[function(){
return{restrict:'E',scope:{cards:'=',selectedCard:'=',onSelect:'&'},template:'<div class="card-item" ng-repeat="card in cards track by card.cardId" ng-class="{selected:card.cardId===selectedCard.cardId}" ng-click="selectCard(card)"><strong>{{card.cardType}} {{card.cardNumber}}</strong><br><span>Status: {{card.status}}</span> | <span>Limit: {{card.creditLimit|currency:"₹":0}}</span> | <span>Balance: {{card.outstandingAmount|currency:"₹":0}}</span></div>',link:function(scope){
scope.selectCard=function(card){
scope.onSelect({card:card});
};
}};
}]);
})();