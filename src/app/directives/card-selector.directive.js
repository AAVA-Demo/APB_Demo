(function(){
'use strict';
angular.module('creditCardApp').directive('cardSelector',[function(){
return{restrict:'A',scope:{cards:'=',selectedCard:'=',onSelect:'&'},template:'<div class="form-group"><label>Select Card:</label><select class="form-control" ng-model="selectedCard" ng-options="card as card.cardName for card in cards track by card.cardId" ng-change="onSelect({card:selectedCard})"></select></div>'};
}]);
})();