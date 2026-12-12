angular.module('multiCardManagement').directive('cardSummary', [function() {
return {
restrict: 'E',
scope: {card: '='},
template: '<div class="panel panel-default card-summary-panel"><div class="panel-heading"><h4 class="panel-title">{{card.cardType}} - {{card.cardNumber}}</h4></div><div class="panel-body"><p><strong>Monthly Spend:</strong> ₹{{card.monthlySpend | number}}</p><p><strong>Credit Limit:</strong> ₹{{card.creditLimit | number}}</p><p><strong>Utilization:</strong> {{card.utilizationPercentage}}%</p><a href="#/cards/{{card.cardId}}" class="btn btn-primary btn-sm btn-block">View Details</a></div></div>'
};
}]);