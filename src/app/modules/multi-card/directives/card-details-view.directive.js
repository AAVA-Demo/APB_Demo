(function(){
'use strict';
angular.module('creditCardApp.multiCard').directive('cardDetailsView',[function(){
return{
restrict:'E',
scope:{card:'=',analysis:'='},
template:'<div class="kpi-card" ng-if="card"><h4>{{card.cardType}} {{card.cardNumber}}</h4><p><strong>Card Holder:</strong> {{card.cardHolderName}}</p><p><strong>Credit Limit:</strong> ${{card.creditLimit|number:2}}</p><p><strong>Available Credit:</strong> ${{card.availableCredit|number:2}}</p><p><strong>Outstanding Balance:</strong> ${{card.outstandingBalance|number:2}}</p><div ng-if="analysis"><h5>Spending Analysis</h5><p><strong>Monthly Spend:</strong> ${{analysis.monthlySpend|number:2}}</p><div ng-repeat="cat in analysis.categoryBreakdown"><span>{{cat.category}}:</span> ${{cat.amount|number:2}}</div></div></div>'
};
}]);
})();