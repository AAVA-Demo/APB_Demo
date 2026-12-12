(function(){
'use strict';
angular.module('cardManagement.module').directive('cardListItem',function(){
return{restrict:'E',scope:{card:'=',onSelect:'&',isSelected:'&',onViewDetail:'&'},template:'<div class="card-item" ng-class="{\"panel-primary\":isSelected({card:card})}" ng-click="onViewDetail({cardId:card.cardId})"><div class="card-number">{{card.cardType}} {{card.cardNumber}}</div><p><strong>{{card.issuerBank}}</strong></p><p>Credit Limit: ${{card.creditLimit.toFixed(2)}}</p><p>Available: ${{card.availableCredit.toFixed(2)}}</p><div class="utilization-bar"><div class="fill" ng-style="{width:card.utilizationPercentage+\'%\'}"></div></div><p class="text-muted">Utilization: {{card.utilizationPercentage.toFixed(1)}}%</p><button class="btn btn-sm btn-default" ng-click="onSelect({card:card});$event.stopPropagation();">{{isSelected({card:card})?"Deselect":"Select for Comparison"}}</button></div>'};
});
})();