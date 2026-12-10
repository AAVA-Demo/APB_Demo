(function(){
'use strict';
angular.module('creditCardManagementModule').directive('cardItem',function(){
return{restrict:'E',scope:{card:'=',onSelect:'&'},template:'<div class="card-item" ng-click="selectCard()">'+
'<div class="card-type">{{card.cardType}}</div>'+
'<div class="card-number">{{card.cardNumber}}</div>'+
'<div class="card-balance">Available: ${{card.availableCredit | number:2}}</div>'+
'<div class="text-muted">Limit: ${{card.creditLimit | number:2}}</div>'+
'</div>',link:function(scope){
scope.selectCard=function(){
if(scope.onSelect){scope.onSelect({card:scope.card});}
};
}};
});
})();