(function(){
'use strict';
angular.module('creditCard.multiManagement').directive('cardSelector',cardSelector);
function cardSelector(){
return{restrict:'E',scope:{cards:'=',selectedCard:'=',onSelect:'&'},template:'<div class="row"><div class="col-md-4 col-sm-6" ng-repeat="card in cards"><div class="card-item" ng-class="{active:card.cardId===selectedCard.cardId}" ng-click="selectCard(card)"><div class="card-number">{{card.cardType}} {{card.cardNumber}}</div><div class="card-detail"><strong>{{card.cardName}}</strong></div><div class="card-detail">Credit Limit: ₹{{card.creditLimit|number}}</div><div class="card-detail">Available: ₹{{card.availableCredit|number}}</div><div class="card-detail">Outstanding: ₹{{card.outstandingBalance|number}}</div></div></div></div>',link:function(scope){
scope.selectCard=function(card){
scope.selectedCard=card;
scope.onSelect({cardId:card.cardId});
};
}};
}
})();