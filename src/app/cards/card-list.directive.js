(function(){
'use strict';
angular.module('cardManagementModule').directive('cardList',[function(){
return{restrict:'E',scope:{cards:'=',onSelect:'&'},template:'<div class="card-list"><div class="card-item" ng-repeat="card in cards" ng-click="selectCard(card)"><div class="card-number">{{card.cardNumber}}</div><div class="card-type">{{card.cardType}} - {{card.bankName}}</div><div class="card-balance">Balance: {{card.outstandingAmount|currency:"₹":0}}</div><div class="card-limit">Limit: {{card.totalLimit|currency:"₹":0}}</div></div></div>',link:function(scope,element,attrs){
scope.selectCard=function(card){
scope.onSelect({card:card});
};
}};
}]);
})();