(function(){
'use strict';
angular.module('creditCard.management').directive('cardItem',[function(){
return{
restrict:'E',
scope:{card:'<',onSelect:'&'},
template:'<div class="card-item" ng-click="selectCard()">'+
'<div class="card-header" ng-style="{backgroundColor:card.metadata.color}">'+
'<img ng-src="{{card.metadata.icon}}" alt="{{card.cardType}}" class="card-icon">'+
'<span class="card-type">{{card.cardType}}</span>'+
'</div>'+
'<div class="card-body">'+
'<p class="card-number">{{card.maskedCardNumber}}</p>'+
'<p class="card-holder">{{card.cardHolderName}}</p>'+
'<div class="card-details">'+
'<div><strong>Balance:</strong> {{card.currentBalance|currency}}</div>'+
'<div><strong>Limit:</strong> {{card.creditLimit|currency}}</div>'+
'<div><strong>Available:</strong> {{card.availableCredit|currency}}</div>'+
'</div>'+
'<span class="card-status" ng-class="{active:card.status===\'Active\',blocked:card.status===\'Blocked\',expired:card.status===\'Expired\'}">{{card.status}}</span>'+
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