(function() {
'use strict';
angular.module('dashboardModule')
.directive('creditCardList', function() {
return {
restrict: 'E',
scope: {
cards: '=',
onCardClick: '&'
},
template: '<div class="credit-card-grid">' +
'<div class="credit-card-item" ng-repeat="card in cards" ng-click="onCardClick({cardId: card.cardId})">' +
'<div class="card-header">' +
'<h4>{{card.cardName}}</h4>' +
'<span class="card-type">{{card.cardType}}</span>' +
'</div>' +
'<div class="card-body">' +
'<p class="card-number">{{card.cardNumber}}</p>' +
'<div class="card-details">' +
'<div class="detail-item">' +
'<span class="label">Credit Limit:</span>' +
'<span class="value">{{card.creditLimit | currency}}</span>' +
'</div>' +
'<div class="detail-item">' +
'<span class="label">Available:</span>' +
'<span class="value">{{card.availableCredit | currency}}</span>' +
'</div>' +
'<div class="detail-item">' +
'<span class="label">Outstanding:</span>' +
'<span class="value">{{card.outstandingBalance | currency}}</span>' +
'</div>' +
'<div class="detail-item">' +
'<span class="label">This Month:</span>' +
'<span class="value">{{card.currentMonthSpend | currency}}</span>' +
'</div>' +
'</div>' +
'<div class="card-status" ng-class="{active: card.status === \'Active\', inactive: card.status !== \'Active\'}">{{card.status}}</div>' +
'</div>' +
'</div>' +
'</div>',
link: function(scope, element, attrs) {
element.addClass('credit-card-list-wrapper');
}
};
});
})();