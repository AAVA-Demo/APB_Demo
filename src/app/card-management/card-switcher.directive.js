(function(){
'use strict';
angular.module('creditCard.cardManagement').directive('cardSwitcher',[function(){
return{restrict:'A',scope:{cards:'=',selectedCard:'=',onSelect:'&'},template:'<div class="card-list"><div ng-repeat="card in cards track by card.cardId" class="card-item" ng-class="{active:card.cardId===selectedCard.cardId}" ng-click="selectCard(card)"><strong>{{card.cardType}}</strong> - {{card.cardNumber}}<br><small>Limit: ₹{{card.creditLimit | number:0}}</small></div></div>',link:function(scope,element,attrs){
scope.selectCard=function(card){
scope.onSelect({card:card});
};
}};
}]);
})();