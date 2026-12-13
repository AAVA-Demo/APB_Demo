(function(){
'use strict';
angular.module('multiCardModule').directive('cardSelector',['CardManagementService',function(CardManagementService){
return{restrict:'E',scope:{cards:'=',selectedCard:'=',onChange:'&'},template:'<div class="card-selector"><label>Select Card:</label><select class="form-control" ng-model="selectedCard" ng-options="card as card.cardName for card in cards" ng-change="handleChange()"></select></div>',link:function(scope,element,attrs){
scope.handleChange=function(){
scope.onChange({card:scope.selectedCard});
scope.$emit("cardChanged",scope.selectedCard.cardId);
};
}};
}]);
})();