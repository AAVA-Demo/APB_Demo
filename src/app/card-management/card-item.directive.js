(function() {
'use strict';
angular.module('creditCard.cardManagement')
.directive('cardItem', function() {
return {
restrict: 'E',
scope: {
card: '=',
onSelect: '&'
},
template: '<div class="panel panel-default card-item" ng-click="selectCard()" style="cursor:pointer;">' +
'<div class="panel-heading">' +
'<h4>{{ card.maskedNumber }}</h4>' +
'</div>' +
'<div class="panel-body">' +
'<p><strong>{{ card.cardHolderName }}</strong></p>' +
'<p>{{ card.bankName }}</p>' +
'<p>Limit: {{ card.creditLimit | currency }}</p>' +
'<p>Available: {{ card.availableCredit | currency }}</p>' +
'<p class="text-muted">Status: {{ card.status }}</p>' +
'</div>' +
'</div>',
link: function(scope, element, attrs) {
scope.selectCard = function() {
scope.onSelect({ card: scope.card });
};
}
};
});
})();