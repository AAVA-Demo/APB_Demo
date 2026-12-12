(function(){
'use strict';
angular.module('creditCardApp')
.directive('cardTile',[function(){
return{
restrict:'E',
scope:{
card:'=',
onSelect:'&'
},
template:'<div class="card-tile" ng-click="onSelect({card:card})">'+'<div class="card-number">{{card.cardType}} ****{{card.cardNumber.slice(-4)}}</div>'+'<div class="card-info"><strong>Bank:</strong> {{card.bankName}}</div>'+'<div class="card-info"><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</div>'+'<div class="card-info"><strong>Balance:</strong> {{card.currentBalance | currency}}</div>'+'<div class="card-info"><strong>Available:</strong> {{card.availableCredit | currency}}</div>'+'<div class="card-info"><strong>Usage:</strong> {{card.usagePercentage}}%</div>'+'<div class="card-info" ng-class="card.status===\'Active\'?\'card-status-active\':\'card-status-inactive\'"><strong>Status:</strong> {{card.status}}</div>'+'</div>'
};
}]);
})();