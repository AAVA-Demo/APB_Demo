(function(){
'use strict';
angular.module('app.cards').directive('cardListItem',cardListItem);
cardListItem.$inject=[];
function cardListItem(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="card-tile" ng-click="onSelect()"><div class="card-type">{{card.cardType}}</div><div class="card-number">{{card.cardNumber}}</div><div class="metric"><span class="metric-label">Credit Limit:</span> <span class="metric-value">₹{{card.creditLimit|number:0}}</span></div><div class="metric"><span class="metric-label">Outstanding:</span> <span class="metric-value" style="color:#e74c3c">₹{{card.outstandingBalance|number:0}}</span></div><div class="metric"><span class="metric-label">Available:</span> <span class="metric-value">₹{{card.availableCredit|number:0}}</span></div></div>'
};
}
})();