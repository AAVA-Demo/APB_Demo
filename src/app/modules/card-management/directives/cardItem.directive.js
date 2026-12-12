(function(){
'use strict';
angular.module('cardManagement')
.directive('cardItem',[function(){
return{
restrict:'E',
scope:{
card:'=',
onSelect:'&'
},
template:'<div class="card-item" ng-click="selectCard()"><div class="card-number">{{card.cardNumber}}</div><div><strong>{{card.cardType}}</strong></div><div>Credit Limit: {{card.creditLimit|currency:"₹"}}</div><div>Available: {{card.availableCredit|currency:"₹"}}</div><div>Outstanding: {{card.outstandingBalance|currency:"₹"}}</div><span class="status" ng-class="{\"active\":card.status===\"Active\",\"inactive\":card.status!==\"Active\"}">{{card.status}}</span></div>',
link:function(scope){
scope.selectCard=function(){
scope.onSelect({card:scope.card});
};
}
};
}]);
})();