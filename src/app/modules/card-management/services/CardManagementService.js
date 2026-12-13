(function(){
'use strict';
angular.module('cardManagementModule').service('CardManagementService',['ApiGatewayService','$q',function(ApiGatewayService,$q){
this.getAllCards=function(userId){
var deferred=$q.defer();
ApiGatewayService.get('/creditcards?userId='+userId).then(function(data){
deferred.resolve(data);
},function(error){
var mockCards=[
{cardId:'card001',cardNumber:'**** **** **** 1234',cardType:'Visa',cardName:'Visa Platinum',creditLimit:20000,currentBalance:5000,availableCredit:15000,outstandingAmount:5000,monthlySpend:1234.56,lastTransactionDate:new Date(),status:'Active'},
{cardId:'card002',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardName:'MasterCard Gold',creditLimit:30000,currentBalance:6567.89,availableCredit:23432.11,outstandingAmount:6567.89,monthlySpend:2345.67,lastTransactionDate:new Date(),status:'Active'},
{cardId:'card003',cardNumber:'**** **** **** 9012',cardType:'Amex',cardName:'Amex Blue',creditLimit:15000,currentBalance:3000,availableCredit:12000,outstandingAmount:3000,monthlySpend:987.66,lastTransactionDate:new Date(),status:'Active'},
{cardId:'card004',cardNumber:'**** **** **** 3456',cardType:'Visa',cardName:'Visa Signature',creditLimit:25000,currentBalance:8000,availableCredit:17000,outstandingAmount:8000,monthlySpend:1500.00,lastTransactionDate:new Date(),status:'Active'},
{cardId:'card005',cardNumber:'**** **** **** 7890',cardType:'MasterCard',cardName:'MasterCard World',creditLimit:40000,currentBalance:12000,availableCredit:28000,outstandingAmount:12000,monthlySpend:3200.00,lastTransactionDate:new Date(),status:'Active'}
];
deferred.resolve(mockCards);
});
return deferred.promise;
};
this.getMonthlyTrends=function(cardId){
var deferred=$q.defer();
ApiGatewayService.get('/transactions/card/'+cardId+'/trends').then(function(data){
deferred.resolve(data);
},function(error){
var mockTrends={cardId:cardId,trends:[{month:'2023-02',totalSpend:1200,transactionCount:15,averageTransactionAmount:80},{month:'2023-03',totalSpend:1350,transactionCount:18,averageTransactionAmount:75},{month:'2023-04',totalSpend:980,transactionCount:12,averageTransactionAmount:81.67},{month:'2023-05',totalSpend:1500,transactionCount:20,averageTransactionAmount:75},{month:'2023-06',totalSpend:1750,transactionCount:22,averageTransactionAmount:79.55},{month:'2023-07',totalSpend:1600,transactionCount:19,averageTransactionAmount:84.21},{month:'2023-08',totalSpend:1400,transactionCount:17,averageTransactionAmount:82.35},{month:'2023-09',totalSpend:1550,transactionCount:21,averageTransactionAmount:73.81},{month:'2023-10',totalSpend:1680,transactionCount:23,averageTransactionAmount:73.04},{month:'2023-11',totalSpend:1820,transactionCount:24,averageTransactionAmount:75.83},{month:'2023-12',totalSpend:2100,transactionCount:28,averageTransactionAmount:75},{month:'2024-01',totalSpend:1234.56,transactionCount:16,averageTransactionAmount:77.16}]};
deferred.resolve(mockTrends);
});
return deferred.promise;
};
}]);
})();