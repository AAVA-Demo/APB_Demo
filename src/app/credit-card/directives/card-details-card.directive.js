(function(){'use strict';angular.module('creditCardModule').directive('cardDetailsCard',[function(){return{restrict:'A',scope:{cardData:'=',onSelect:'&',isSelected:'='},template:'<div class="card-item" ng-click="selectCard()" ng-class="{\"selected\":isSelected}">'+
'<div class="card-type">{{cardData.cardType}}</div>'+
'<div class="card-number">{{cardData.maskedCardNumber}}</div>'+
'<div class="card-holder">{{cardData.cardHolderName}}</div>'+
'<div class="card-expiry">Expires: {{cardData.expiryDate}}</div>'+
'<div class="card-details">'+
'<div class="detail-item">'+
'<div class="detail-label">Credit Limit</div>'+
'<div class="detail-value">₹{{cardData.creditLimit|number:0}}</div>'+
'</div>'+
'<div class="detail-item">'+
'<div class="detail-label">Available</div>'+
'<div class="detail-value">₹{{cardData.availableCredit|number:0}}</div>'+
'</div>'+
'<div class="detail-item">'+
'<div class="detail-label">Outstanding</div>'+
'<div class="detail-value">₹{{cardData.outstandingBalance|number:0}}</div>'+
'</div>'+
'</div>'+
'<div ng-if="cardData.monthlySpend" style="margin-top:10px;padding-top:10px;border-top:1px solid #eee">'+
'<div class="detail-label">Monthly Spend: <strong>₹{{cardData.monthlySpend|number:0}}</strong></div>'+
'<div class="detail-label">Yearly Spend: <strong>₹{{cardData.yearlySpend|number:0}}</strong></div>'+
'</div>'+
'</div>',link:function(scope,element,attrs){scope.selectCard=function(){if(scope.onSelect){scope.onSelect();}};}};} ]);})();