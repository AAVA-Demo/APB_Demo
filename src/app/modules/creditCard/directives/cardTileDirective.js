(function(){
'use strict';
angular.module('creditCardModule').directive('cardTile',[function(){
return{
restrict:'E',
scope:{
card:'=',
onSelect:'&'
},
template:'<div class="card-tile" ng-class="{blocked:card.status===\'Blocked\',expired:card.status===\'Expired\'}" ng-click="selectCard()">'+
'<h4>{{card.bankName}} - {{card.cardType}}</h4>'+
'<div class="card-number">{{card.cardNumber}}</div>'+
'<div class="card-info">'+
'<div><label>Credit Limit</label><span>{{card.totalCreditLimit|currency}}</span></div>'+
'<div><label>Available</label><span>{{card.availableCredit|currency}}</span></div>'+
'<div><label>Outstanding</label><span>{{card.outstandingAmount|currency}}</span></div>'+
'</div>'+
'<div class="card-info" style="margin-top:10px">'+
'<div><label>Monthly Spend</label><span>{{card.monthlySpend|currency}}</span></div>'+
'<div><label>Status</label><span ng-class="{\'text-success\':card.status===\'Active\',\'text-danger\':card.status===\'Blocked\',\'text-warning\':card.status===\'Expired\'}">{{card.status}}</span></div>'+
'<div><label>Expires</label><span>{{card.expiryDate|date:\'MM/yy\'}}</span></div>'+
'</div>'+
'</div>',
link:function(scope,element,attrs){
scope.selectCard=function(){
if(scope.onSelect){
scope.onSelect({card:scope.card});
}
};
}
};
}]);
})();