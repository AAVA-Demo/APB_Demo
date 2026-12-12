(function(){
'use strict';
angular.module('creditCardDashboard').service('CreditCardDataService',CreditCardDataService);
CreditCardDataService.$inject=['ApiGatewayService'];
function CreditCardDataService(ApiGatewayService){
this.fetchCards=function(){
return ApiGatewayService.get('/creditcards').then(function(response){
return response.data;
}).catch(function(error){
console.error('Error fetching credit cards:',error);
return mockCards();
});
};
function mockCards(){
return[
{cardId:'1',cardNumber:'**** **** **** 1234',cardType:'Visa',cardHolderName:'John Doe',creditLimit:10000,availableCredit:7500,outstandingAmount:2500,monthlySpend:1200,lastUpdated:new Date()},
{cardId:'2',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardHolderName:'John Doe',creditLimit:15000,availableCredit:12000,outstandingAmount:3000,monthlySpend:1800,lastUpdated:new Date()},
{cardId:'3',cardNumber:'**** **** **** 9012',cardType:'Amex',cardHolderName:'John Doe',creditLimit:20000,availableCredit:18000,outstandingAmount:2000,monthlySpend:950,lastUpdated:new Date()}
];
}
}
})();