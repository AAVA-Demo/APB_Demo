(function(){
'use strict';
angular.module('cards.module').directive('cardSelector',function(){return{restrict:'E',scope:{cards:'=',selectedCard:'=',onSelect:'&'},template:'<div class="card-selector"><select class="form-control" ng-model="selectedCard" ng-options="card as card.cardNumber for card in cards track by card.cardId" ng-change="onSelect({card:selectedCard})"><option value="">-- Select a Card --</option></select></div>'};});
})();