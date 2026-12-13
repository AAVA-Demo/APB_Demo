(function(){
'use strict';
angular.module('cardManagement').directive('cardSelector',[function(){
return{restrict:'E',scope:{cards:'=',selectedCardId:'=',onSelect:'&'},template:'<div class="card-selector"><div ng-repeat="card in cards" class="card-item" ng-class="{selected:card.cardId===selectedCardId}" ng-click="selectCard(card.cardId)"><div class="card-number">{{card.cardType}} {{card.cardNumber}}</div><div class="card-details"><div><strong>Limit:</strong> ₹{{card.creditLimit|number:0}}</div><div><strong>Balance:</strong> ₹{{card.currentBalance|number:0}}</div><div><strong>Available:</strong> ₹{{card.availableCredit|number:0}}</div></div></div></div>',link:function(scope,element,attrs){
scope.selectCard=function(cardId){
scope.onSelect({cardId:cardId});
};
}};
}]);
})();