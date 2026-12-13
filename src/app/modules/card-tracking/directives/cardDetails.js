(function(){
'use strict';
angular.module('cardTrackingModule').directive('cardDetails',[function(){
return{restrict:'E',scope:{card:'=',analysis:'='},template:'<div class="card-details" ng-if="card"><h3>Card Details</h3><p><strong>Card:</strong> {{card.cardNumber}} ({{card.cardType}})</p><p><strong>Bank:</strong> {{card.bankName}}</p><p><strong>Limit:</strong> {{card.totalLimit|currency}}</p><p><strong>Outstanding:</strong> {{card.outstandingAmount|currency}}</p><div ng-if="analysis"><h4>Spend Analysis</h4><p><strong>Monthly Spend:</strong> {{analysis.monthlySpend|currency}}</p><p><strong>Transactions:</strong> {{analysis.transactionCount}}</p><h5>Category Breakdown</h5><ul><li ng-repeat="cat in analysis.categoryBreakdown">{{cat.category}}: {{cat.amount|currency}}</li></ul></div></div>'};
}]);
})();