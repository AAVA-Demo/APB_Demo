(function(){
'use strict';
angular.module('cardManagement')
.directive('creditCardTile',function(){
return{
restrict:'E',
scope:{card:'=',selected:'=',onToggle:'&'},
template:'<div class="card-tile" ng-class="{selected:selected}" ng-click="onToggle()">'+
'<div class="card-type">{{card.cardType}}</div>'+
'<div class="card-number">{{card.cardNumber}}</div>'+
'<div><strong>{{card.cardHolderName}}</strong></div>'+
'<div class="row" style="margin-top:10px">'+
'<div class="col-xs-6"><small>Limit:</small><br><strong>{{card.creditLimit|currency}}</strong></div>'+
'<div class="col-xs-6"><small>Available:</small><br><strong>{{card.availableCredit|currency}}</strong></div>'+
'</div>'+
'<div class="row" style="margin-top:5px">'+
'<div class="col-xs-6"><small>Outstanding:</small><br><strong>{{card.outstandingAmount|currency}}</strong></div>'+
'<div class="col-xs-6"><small>Expires:</small><br><strong>{{card.expiryDate}}</strong></div>'+
'</div>'+
'</div>'
};
});
})();