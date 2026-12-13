(function(){
'use strict';
angular.module('cardTrackingModule').directive('cardGrid',[function(){
return{restrict:'E',scope:{cards:'=',onSelect:'&'},template:'<div class="card-grid"><div class="card-item" ng-repeat="card in cards" ng-click="selectCard(card.cardId)"><div class="card-header"><strong>{{card.cardNumber}}</strong> - {{card.cardType}}</div><div class="card-body"><p>Balance: {{card.outstandingAmount|currency}}</p><p>Limit: {{card.totalLimit|currency}}</p><p>Available: {{card.availableCredit|currency}}</p></div></div></div>',link:function(scope){
scope.selectCard=function(cardId){
scope.onSelect({cardId:cardId});
};
}};
}]);
})();