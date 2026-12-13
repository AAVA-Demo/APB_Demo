(function(){
'use strict';
angular.module('creditCardApp').directive('cardDetail',[function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="panel panel-default card-detail-box" ng-click="selectCard()">'+
'<div class="panel-body">'+
'<h4>{{card.cardType}}</h4>'+
'<p><strong>{{card.maskedCardNumber}}</strong></p>'+
'<p>Credit Limit: ${{card.creditLimit | number:2}}</p>'+
'<p>Available: ${{card.availableCredit | number:2}}</p>'+
'</div>'+
'</div>',
link:function(scope){
scope.selectCard=function(){
scope.onSelect({card:scope.card});
};
}
};
}]);
})();