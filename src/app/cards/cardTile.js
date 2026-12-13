(function(){
'use strict';
angular.module('creditCardApp')
.directive('cardTile',[function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="panel panel-default card-tile" ng-click="selectCard()">'+
'<div class="panel-body">'+
'<h4>{{card.cardType}}</h4>'+
'<p class="card-number">**** **** **** {{card.cardNumber|cardMask}}</p>'+
'<p><strong>Credit Limit:</strong> {{card.creditLimit|currency}}</p>'+
'<p><strong>Available:</strong> {{card.availableCredit|currency}}</p>'+
'<p><strong>Outstanding:</strong> {{card.outstandingBalance|currency}}</p>'+
'<span class="badge" ng-class="{"badge-success":card.isActive,"badge-default":!card.isActive}">{{card.isActive?"Active":"Inactive"}}</span>'+
'</div>'+
'</div>',
link:function(scope,element,attrs){
scope.selectCard=function(){
scope.onSelect({card:scope.card});
};
element.find('.card-tile').css('cursor','pointer');
}
};
}]);
})();