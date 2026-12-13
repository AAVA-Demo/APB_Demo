(function(){
'use strict';
angular.module('creditCardApp').factory('transactionDataFactory',['$http','$q',function($http,$q){
var baseUrl='/api/transactions';
var mockTransactions=[
{transactionId:'T001',cardId:'C001',amount:50.25,category:'Food & Dining',merchant:'Restaurant A',transactionDate:new Date('2024-01-15'),description:'Dinner'},
{transactionId:'T002',cardId:'C001',amount:75.00,category:'Fuel',merchant:'Gas Station B',transactionDate:new Date('2024-01-18'),description:'Fuel'},
{transactionId:'T003',cardId:'C002',amount:120.50,category:'Shopping',merchant:'Store C',transactionDate:new Date('2024-01-20'),description:'Clothing'},
{transactionId:'T004',cardId:'C001',amount:200.00,category:'Travel',merchant:'Airline D',transactionDate:new Date('2024-02-05'),description:'Flight'},
{transactionId:'T005',cardId:'C003',amount:45.00,category:'Entertainment',merchant:'Cinema E',transactionDate:new Date('2024-02-10'),description:'Movie'},
{transactionId:'T006',cardId:'C002',amount:90.00,category:'Utilities',merchant:'Electric Co',transactionDate:new Date('2024-02-15'),description:'Bill'},
{transactionId:'T007',cardId:'C001',amount:60.00,category:'Healthcare',merchant:'Pharmacy F',transactionDate:new Date('2024-03-01'),description:'Medicine'},
{transactionId:'T008',cardId:'C003',amount:150.00,category:'Education',merchant:'Bookstore G',transactionDate:new Date('2024-03-10'),description:'Books'},
{transactionId:'T009',cardId:'C002',amount:30.00,category:'Miscellaneous',merchant:'Store H',transactionDate:new Date('2024-03-15'),description:'Other'}
];
function generateMonthlyData(){
var months=['2023-07','2023-08','2023-09','2023-10','2023-11','2023-12','2024-01','2024-02','2024-03','2024-04','2024-05','2024-06'];
return months.map(function(m){
return{month:m,totalSpend:Math.floor(Math.random()*2000)+500};
});
}
return{
getAllTransactions:function(){
return $q.resolve(mockTransactions);
},
getMonthlyTransactions:function(){
var currentMonth=new Date().toISOString().slice(0,7);
var filtered=mockTransactions.filter(function(t){
return t.transactionDate.toISOString().slice(0,7)===currentMonth;
});
return $q.resolve(filtered);
},
getMonthlySpend:function(){
var total=mockTransactions.reduce(function(sum,t){return sum+t.amount;},0);
var breakdown=mockTransactions.map(function(t){return{cardId:t.cardId,spend:t.amount};});
return $q.resolve({currentMonth:new Date().toISOString().slice(0,7),totalSpend:total,cardBreakdown:breakdown});
},
getTransactions:function(startDate,endDate){
return $q.resolve(mockTransactions);
},
getTransactionsByCategory:function(category){
var filtered=mockTransactions.filter(function(t){return t.category===category;});
return $q.resolve(filtered);
},
getCardTransactions:function(cardId){
var filtered=mockTransactions.filter(function(t){return t.cardId===cardId;});
var summary={cardId:cardId,monthlyTotal:filtered.reduce(function(s,t){return s+t.amount;},0),transactionCount:filtered.length};
return $q.resolve(summary);
},
getMonthlyTrends:function(){
return $q.resolve(generateMonthlyData());
}
};
}]);
})();