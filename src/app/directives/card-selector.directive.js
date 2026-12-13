(function(){
'use strict';
angular.module('creditCardApp').directive('cardSelector',function(){return{restrict:'E',scope:{cards:'=',onSelect:'&'},template:'<div class="card-selector"><div class="card-item" ng-repeat="card in cards" ng-click="selectCard(card)" ng-class="{active:card.cardId===selectedCardId}"><strong>{{card.cardType}}</strong> - {{card.cardNumber}}</div></div>',link:function(scope){scope.selectedCardId=null;scope.selectCard=function(card){scope.selectedCardId=card.cardId;scope.onSelect({card:card});};}};
});
})();