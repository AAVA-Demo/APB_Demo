(function() {
'use strict';
angular.module('dashboardModule').component('creditCardList', {
bindings: {
cards: '<'
},
template: '<div class="credit-card-list"><div class="card-item" ng-repeat="card in $ctrl.cards"><div class="card-header"><span class="card-name">{{card.cardName}}</span><span class="card-type badge">{{card.cardType}}</span></div><div class="card-number">{{card.cardNumber}}</div><div class="card-details"><div class="detail-row"><span>Credit Limit:</span><span>{{card.creditLimit | currency}}</span></div><div class="detail-row"><span>Available Credit:</span><span>{{card.availableCredit | currency}}</span></div><div class="detail-row"><span>Outstanding:</span><span>{{card.outstandingAmount | currency}}</span></div><div class="detail-row"><span>Monthly Spend:</span><span>{{card.monthlySpend | currency}}</span></div><div class="detail-row"><span>Utilization:</span><span>{{card.utilizationPercentage}}%</span></div></div></div></div>'
});
})();