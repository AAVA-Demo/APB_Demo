(function(){
'use strict';
angular.module('cardManagement').directive('creditCardTile',[function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&',isSelected:'='},
template:'<div class="panel" ng-class="{\"panel-primary\":isSelected,\"panel-default\":!isSelected}" style="cursor:pointer;" ng-click="onSelect()"><div class="panel-heading"><h4>{{card.cardName}} <span class="badge pull-right">{{card.cardType}}</span></h4></div><div class="panel-body"><p><strong>Card Number:</strong> {{card.cardNumber}}</p><p><strong>Credit Limit:</strong> ${{card.creditLimit | number:2}}</p><p><strong>Available Credit:</strong> ${{card.availableCredit | number:2}}</p><p><strong>Outstanding:</strong> ${{card.outstandingAmount | number:2}}</p><p><strong>Utilization:</strong> {{card.utilization}}%</p><p><strong>Monthly Spend:</strong> ${{card.monthlySpend | number:2}}</p><p><strong>Transactions:</strong> {{card.transactionCount}}</p></div></div>'
};
}]);
})();