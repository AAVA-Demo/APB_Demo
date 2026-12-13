(function(){
'use strict';
angular.module('creditCardApp').directive('cardDisplay',[function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="card-item" ng-class="{selected:card.isSelected}" ng-click="selectCard()">'+
'<div class="card-header">'+
'<div class="card-type">{{card.cardName}}</div>'+
'<div class="card-number">{{card.cardNumber}}</div>'+
'</div>'+
'<div class="card-stats">'+
'<div><div class="label">Limit</div><div class="amount">₹{{card.totalLimit|number:0}}</div></div>'+
'<div><div class="label">Available</div><div class="amount">₹{{card.availableCredit|number:0}}</div></div>'+
'<div><div class="label">Outstanding</div><div class="amount">₹{{card.outstandingAmount|number:0}}</div></div>'+
'<div><div class="label">Monthly Spend</div><div class="amount">₹{{card.monthlySpend|number:0}}</div></div>'+
'</div>'+
'</div>',
link:function(scope){
scope.selectCard=function(){
if(scope.onSelect){
scope.onSelect({card:scope.card});
}
};
}
};
}]);
})();