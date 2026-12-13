(function() {
'use strict';
angular.module('cardManagement').directive('cardCompare', cardCompare);
cardCompare.$inject = ['$timeout'];
function cardCompare($timeout) {
return {
restrict: 'A',
scope: {
cards: '='
},
template: '<div class="row" style="margin-top: 20px;"><div class="col-md-12"><h3>Card Comparison</h3></div><div class="col-md-4" ng-repeat="card in cards"><div class="panel panel-info"><div class="panel-heading"><h4>{{card.cardType}} - {{card.cardNumber}}</h4></div><div class="panel-body"><p><strong>Credit Limit:</strong> ₹{{card.creditLimit | number:0}}</p><p><strong>Current Balance:</strong> ₹{{card.currentBalance | number:0}}</p><p><strong>Available Credit:</strong> ₹{{card.availableCredit | number:0}}</p><p><strong>Utilization:</strong> {{card.utilizationRate}}%</p><p><strong>Monthly Spend:</strong> ₹{{card.monthlySpend | number:0}}</p></div></div></div></div>',
link: function(scope, element, attrs) {
$timeout(function() {
console.log('Card comparison rendered for', scope.cards.length, 'cards');
}, 0);
}
};
}
})();