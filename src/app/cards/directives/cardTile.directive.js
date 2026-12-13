(function() {
'use strict';
angular.module('multiCardManagement').directive('cardTile', [function() {
return {
restrict: 'E',
scope: {
card: '=',
onClick: '&'
},
template: '<div class="card-tile" ng-click="onClick({cardId: card.cardId})">' +
'<h4>{{card.cardType}} - {{card.issuerName}}</h4>' +
'<div class="card-number">{{card.cardNumber}}</div>' +
'<div class="card-limit">Credit Limit: ₹{{card.creditLimit | number:0}}</div>' +
'<div>Available: ₹{{card.availableCredit | number:0}}</div>' +
'<div class="utilization">Utilization: {{card.utilizationRate}}%</div>' +
'</div>'
};
}]);
})();