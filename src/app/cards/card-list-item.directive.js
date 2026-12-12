(function(){
'use strict';
angular.module('multiCardModule').directive('cardListItem',[function(){
return{
restrict:'E',
scope:{card:'=',onClick:'&'},
template:'<div class="card-item" ng-click="onClick({cardId:card.cardId})">'+
'<div class="card-number">{{card.cardNumber}}</div>'+
'<div class="card-details">'+
'<strong>{{card.cardName}}</strong> ({{card.cardType}})<br>'+
'Issuer: {{card.issuerName}}<br>'+
'Credit Limit: {{card.creditLimit|currency:"₹":0}}<br>'+
'Available: {{card.availableCredit|currency:"₹":0}}<br>'+
'Outstanding: {{card.outstandingAmount|currency:"₹":0}}<br>'+
'Status: <span ng-class="{"text-success":card.status===\'Active\',"text-danger":card.status!==\'Active\'}">{{card.status}}</span>'+
'</div>'+
'</div>'
};
}]);
})();