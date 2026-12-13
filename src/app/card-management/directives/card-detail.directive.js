(function() {
'use strict';
angular.module('creditCardApp.cardManagement').directive('cardDetail', cardDetail);
cardDetail.$inject = ['$filter'];
function cardDetail($filter) {
return {
restrict: 'E',
scope: {card: '=', analysis: '='},
template: '<div class="card-detail" ng-if="card"><h3>{{card.cardType}}</h3><p>Card Number: {{card.cardNumber}}</p><p>Bank: {{card.bankName}}</p><p>Credit Limit: {{card.creditLimit | currency}}</p><p>Available Credit: {{card.availableCredit | currency}}</p><p>Current Balance: {{card.currentBalance | currency}}</p><p>Utilization: {{card.utilizationPercentage}}%</p><p>Monthly Spend: {{card.monthlySpend | currency}}</p><div ng-if="analysis"><h4>Spend Analysis</h4><p>Current Month: {{analysis.currentMonthSpend | currency}}</p><p>Trend: {{analysis.spendTrend}}</p><p>Top Categories:</p><ul><li ng-repeat="cat in analysis.topCategories">{{cat.category}}: {{cat.amount | currency}}</li></ul></div></div>'
};
}
})();