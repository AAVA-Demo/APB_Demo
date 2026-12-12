(function(){
'use strict';
angular.module('creditCardApp')
.directive('cardTile',[function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="card-tile" ng-click="selectCard()">'+
'<h4>{{card.cardType}}</h4>'+
'<p class="card-number">{{card.cardNumber}}</p>'+
'<p><strong>Limit:</strong> ${{card.creditLimit}}</p>'+
'<p><strong>Available:</strong> ${{card.availableCredit}}</p>'+
'<p><strong>Outstanding:</strong> ${{card.outstandingAmount}}</p>'+
'<p><strong>Utilization:</strong> {{card.utilizationPercentage}}%</p>'+
'</div>',
link:function(scope){
scope.selectCard=function(){
scope.onSelect({card:scope.card});
};
}
};
}]);
})();