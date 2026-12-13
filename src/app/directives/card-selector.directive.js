(function(){
'use strict';
angular.module('creditCardApp').directive('cardSelector',[function(){
return{
restrict:'E',scope:{cards:'=',onSelect:'&'},template:'<div class="card-selector"><div class="list-group"><a href="#" class="list-group-item" ng-repeat="card in cards track by card.cardId" ng-click="selectCard(card)">{{card.bankName}} - {{card.cardNumber}}</a></div></div>',link:function(scope,element,attrs){
scope.selectCard=function(card){
scope.onSelect({card:card});
};
}
};
}]);
})();