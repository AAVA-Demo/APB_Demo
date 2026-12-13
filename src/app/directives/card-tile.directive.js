(function(){
'use strict';
angular.module('creditCardApp').directive('cardTile',[function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="card-tile" ng-click="selectCard()">'+
'<h4>{{card.bankName}}</h4>'+
'<p class="card-number">{{card.cardNumber}}</p>'+
'<p><strong>Credit Limit:</strong> ${{card.creditLimit | number:2}}</p>'+
'<p><strong>Available:</strong> ${{card.availableCredit | number:2}}</p>'+
'<p ng-if="card.spendData"><strong>Current Month Spend:</strong> ${{card.spendData.currentMonthSpend | number:2}}</p>'+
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