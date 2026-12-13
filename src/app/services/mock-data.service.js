(function(){
'use strict';
angular.module('creditCardApp').service('MockDataService',[function(){
var self=this;
var mockCards=[{cardId:'card-001',cardNumber:'****1234',cardType:'Visa',cardName:'Visa Platinum',issuer:'HDFC Bank',cardholderName:'John Doe',creditLimit:50000,availableCredit:35000,outstandingBalance:15000,currentBalance:15000,monthlySpend:8500,expiryDate:'12/25',status:'Active'},{cardId:'card-002',cardNumber:'****5678',cardType:'Mastercard',cardName:'Mastercard Gold',issuer:'ICICI Bank',cardholderName:'John Doe',creditLimit:30000,availableCredit:22000,outstandingBalance:8000,currentBalance:8000,monthlySpend:4200,expiryDate:'06/26',status:'Active'},{cardId:'card-003',cardNumber:'****9012',cardType:'Amex',cardName:'American Express',issuer:'Amex',cardholderName:'John Doe',creditLimit:75000,availableCredit:60000,outstandingBalance:15000,currentBalance:15000,monthlySpend:12000,expiryDate:'09/27',status:'Active'},{cardId:'card-004',cardNumber:'****3456',cardType:'Visa',cardName:'Visa Signature',issuer:'SBI',cardholderName:'John Doe',creditLimit:40000,availableCredit:30000,outstandingBalance:10000,currentBalance:10000,monthlySpend:6500,expiryDate:'03/26',status:'Active'},{cardId:'card-005',cardNumber:'****7890',cardType:'Mastercard',cardName:'Mastercard Platinum',issuer:'Axis Bank',cardholderName:'John Doe',creditLimit:60000,availableCredit:45000,outstandingBalance:15000,currentBalance:15000,monthlySpend:9800,expiryDate:'11/25',status:'Active'}];
var categorySpending=[{category:'Food & Dining',amount:8500,transactionCount:45,percentage:20.5},{category:'Fuel',amount:4200,transactionCount:12,percentage:10.1},{category:'Shopping',amount:12000,transactionCount:28,percentage:28.9},{category:'Travel',amount:6500,transactionCount:8,percentage:15.7},{category:'Entertainment',amount:3200,transactionCount:15,percentage:7.7},{category:'Utilities',amount:2800,transactionCount:6,percentage:6.7},{category:'Healthcare',amount:1500,transactionCount:4,percentage:3.6},{category:'Education',amount:1800,transactionCount:3,percentage:4.3},{category:'Miscellaneous',amount:1000,transactionCount:10,percentage:2.4}];
var monthlyTrends=[{month:'2024-01',totalSpend:38000,amount:38000},{month:'2024-02',totalSpend:42000,amount:42000},{month:'2024-03',totalSpend:39500,amount:39500},{month:'2024-04',totalSpend:45000,amount:45000},{month:'2024-05',totalSpend:41000,amount:41000},{month:'2024-06',totalSpend:43500,amount:43500},{month:'2024-07',totalSpend:40000,amount:40000},{month:'2024-08',totalSpend:44000,amount:44000},{month:'2024-09',totalSpend:42500,amount:42500},{month:'2024-10',totalSpend:46000,amount:46000},{month:'2024-11',totalSpend:43000,amount:43000},{month:'2024-12',totalSpend:41500,amount:41500}];
self.getUserCards=function(){return angular.copy(mockCards);};
self.getDashboardSummary=function(){
var totalCreditLimit=mockCards.reduce(function(sum,card){return sum+card.creditLimit;},0);
var totalAvailableCredit=mockCards.reduce(function(sum,card){return sum+card.availableCredit;},0);
var totalOutstanding=mockCards.reduce(function(sum,card){return sum+card.outstandingBalance;},0);
var totalMonthlySpend=mockCards.reduce(function(sum,card){return sum+card.monthlySpend;},0);
var utilizationPercentage=((totalCreditLimit-totalAvailableCredit)/totalCreditLimit*100).toFixed(2);
return{monthlySpend:totalMonthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:totalAvailableCredit,outstandingAmount:totalOutstanding,cardCount:mockCards.length,utilizationPercentage:parseFloat(utilizationPercentage),lastUpdated:new Date().toISOString()};
};
self.getKPIs=function(){
var summary=self.getDashboardSummary();
var utilizationRate=summary.utilizationPercentage;
return{monthlySpend:summary.monthlySpend,totalCreditLimit:summary.totalCreditLimit,availableCredit:summary.availableCredit,outstandingAmount:summary.outstandingAmount,utilizationRate:utilizationRate,lastUpdated:summary.lastUpdated};
};
self.getCategorySpending=function(){return angular.copy(categorySpending);};
self.getMonthlyTrends=function(){return angular.copy(monthlyTrends);};
self.getSpendingInsights=function(){
var totalSpend=categorySpending.reduce(function(sum,cat){return sum+cat.amount;},0);
var topCategory=categorySpending.reduce(function(max,cat){return cat.amount>max.amount?cat:max;},{amount:0});
return{categories:angular.copy(categorySpending),monthlyTrends:angular.copy(monthlyTrends),topCategory:topCategory.category,totalSpend:totalSpend,period:{startDate:'2024-01-01',endDate:'2024-12-31'}};
};
}]);
})();