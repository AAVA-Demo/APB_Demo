(function(){
'use strict';
angular.module('creditCardApp').directive('cardTile',[function(){
return{restrict:'E',scope:{card:'=',onSelect:'&',isSelected:'='},template:'<div class="card-tile" ng-click="onSelect()" ng-class="{\"panel-primary\": isSelected}"><div class="card-number">{{card.cardNumber}}</div><div style="margin:10px 0"><span class="label label-info">{{card.cardType}}</span> <span class="text-muted">{{card.issuerName}}</span></div><div><strong>Credit Limit:</strong> ${{card.creditLimit | number:0}}</div><div><strong>Monthly Spend:</strong> ${{card.monthlySpend | number:2}}</div><div style="margin-top:10px"><small>Utilization: {{card.utilizationRate}}%</small><div class="utilization-bar"><div class="utilization-fill" ng-class="{\"utilization-high\": card.utilizationRate > 70}" ng-style="{width: card.utilizationRate + \"%\"}"></div></div></div></div>'};
}]);
})();