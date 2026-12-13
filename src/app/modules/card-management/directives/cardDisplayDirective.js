(function(){
'use strict';
angular.module('cardManagementModule').directive('cardDisplay',[function(){
return{restrict:'E',scope:{card:'=',onSelect:'&'},template:'<div class="col-xs-12 col-sm-6 col-md-4"><div class="panel panel-default" ng-click="onSelect({cardId:card.cardId})" style="cursor:pointer;"><div class="panel-heading"><strong>{{card.cardHolderName}}</strong></div><div class="panel-body"><p><strong>{{card.cardType}}</strong></p><p>{{card.cardNumber}}</p><p>Issuer: {{card.issuer}}</p><p>Limit: {{card.creditLimit | currency}}</p><p>Available: {{card.availableBalance | currency}}</p><p>Balance: {{card.currentBalance | currency}}</p><p>Expires: {{card.expiryDate}}</p><p>Last Transaction: {{card.lastTransactionDate | date:"short"}}</p></div></div></div>'};
}]);
})();