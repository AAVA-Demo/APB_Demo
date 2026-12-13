(function(){
'use strict';
angular.module('app.cardManagement').directive('cardDetailView',[function(){
return{
restrict:'E',
scope:{
card:'='
},
template:'<div ng-if="card" class="kpi-card">'+
'<h3>{{card.cardType}}</h3>'+
'<div class="row">'+
'<div class="col-sm-6"><strong>Card Number:</strong> {{card.cardNumber}}</div>'+
'<div class="col-sm-6"><strong>Card Holder:</strong> {{card.cardHolderName}}</div>'+
'</div>'+
'<div class="row" style="margin-top:15px">'+
'<div class="col-sm-6"><strong>Issuer:</strong> {{card.issuer}}</div>'+
'<div class="col-sm-6"><strong>Expiry Date:</strong> {{card.expiryDate}}</div>'+
'</div>'+
'<div class="row" style="margin-top:15px">'+
'<div class="col-sm-6"><strong>Status:</strong> <span class="label label-success">{{card.status}}</span></div>'+
'</div>'+
'<hr>'+
'<div class="row">'+
'<div class="col-sm-4">'+
'<div class="kpi-value" style="font-size:24px">₹{{card.creditLimit | number:0}}</div>'+
'<div class="kpi-label">Credit Limit</div>'+
'</div>'+
'<div class="col-sm-4">'+
'<div class="kpi-value" style="font-size:24px">₹{{card.currentBalance | number:0}}</div>'+
'<div class="kpi-label">Current Balance</div>'+
'</div>'+
'<div class="col-sm-4">'+
'<div class="kpi-value" style="font-size:24px;color:#27ae60">₹{{card.availableCredit | number:0}}</div>'+
'<div class="kpi-label">Available Credit</div>'+
'</div>'+
'</div>'+
'<div class="row" style="margin-top:20px">'+
'<div class="col-sm-12">'+
'<div class="progress">'+
'<div class="progress-bar progress-bar-info" role="progressbar" style="width:{{(card.currentBalance/card.creditLimit)*100}}%">'+
'{{((card.currentBalance/card.creditLimit)*100).toFixed(1)}}% Utilized'+
'</div>'+
'</div>'+
'</div>'+
'</div>'+
'</div>'+
'<div ng-if="!card" class="alert alert-info">Select a card to view details</div>'
};
}]);
})();