angular.module('creditCardApp').directive('cardTile', function() {
return {
restrict: 'E',
scope: {
card: '=',
onSelect: '&',
isSelected: '='
},
template: '<a href="" class="list-group-item" ng-class="{active: isSelected}" ng-click="selectCard()"><h5 class="list-group-item-heading">{{card.cardType}} - {{card.cardNumber}}</h5><p class="list-group-item-text">Balance: {{card.currentBalance | currency}}</p></a>',
link: function(scope) {
scope.selectCard = function() {
scope.onSelect();
};
}
};
});