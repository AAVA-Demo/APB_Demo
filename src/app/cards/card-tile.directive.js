(function(){
'use strict';
angular.module('creditCardApp').directive('cardTile',['MultiCardService',function(MultiCardService){
return{
restrict:'E',
scope:{card:'=',onSelect:'&',isSelected:'='},
template:'<div class="card-tile" ng-class="{\'selected\':isSelected}" ng-click="select()">'+
'<div class="card-type">{{card.cardType}} - {{card.issuer}}</div>'+
'<div class="card-number">{{card.cardNumber}}</div>'+
'<div><strong>{{card.cardName}}</strong></div>'+
'<div>Credit Limit: {{card.creditLimit | currency:"₹":0}}</div>'+
'<div>Available: {{card.availableCredit | currency:"₹":0}}</div>'+
'<div>Monthly Spend: {{card.monthlySpend | currency:"₹":0}}</div>'+
'<div>Status: <span class="label" ng-class="{\'label-success\':card.status===\'Active\',\'label-danger\':card.status!==\'Active\'}">{{card.status}}</span></div>'+
'</div>',
link:function(scope){
scope.select=function(){
scope.onSelect({cardId:scope.card.cardId});
};
}
};
}]);
})();