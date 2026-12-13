(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataService',['$http','$q','API_ENDPOINTS',function($http,$q,API_ENDPOINTS){
function fetchMonthlyTransactions(cardId){
var currentMonth=new Date().getMonth();
var currentYear=new Date().getFullYear();
var mockTransactions=[{transactionId:'txn001',cardId:'card001',amount:1200,date:new Date(currentYear,currentMonth,5),category:'Food & Dining',merchant:'Restaurant A'},{transactionId:'txn002',cardId:'card001',amount:3500,date:new Date(currentYear,currentMonth,10),category:'Shopping',merchant:'Mall B'},{transactionId:'txn003',cardId:'card002',amount:800,date:new Date(currentYear,currentMonth,12),category:'Fuel',merchant:'Gas Station C'},{transactionId:'txn004',cardId:'card001',amount:2500,date:new Date(currentYear,currentMonth,15),category:'Travel',merchant:'Airline D'},{transactionId:'txn005',cardId:'card003',amount:5000,date:new Date(currentYear,currentMonth,18),category:'Entertainment',merchant:'Cinema E'},{transactionId:'txn006',cardId:'card002',amount:1500,date:new Date(currentYear,currentMonth,20),category:'Utilities',merchant:'Electric Co'},{transactionId:'txn007',cardId:'card001',amount:2000,date:new Date(currentYear,currentMonth,22),category:'Healthcare',merchant:'Hospital F'},{transactionId:'txn008',cardId:'card003',amount:3000,date:new Date(currentYear,currentMonth,25),category:'Education',merchant:'University G'},{transactionId:'txn009',cardId:'card002',amount:500,date:new Date(currentYear,currentMonth,28),category:'Miscellaneous',merchant:'Store H'}];
if(cardId){
mockTransactions=mockTransactions.filter(function(t){return t.cardId===cardId;});
}
return $q.resolve(mockTransactions);
}
function fetchTransactions(startDate,endDate,cardId){
var mockTransactions=[];
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var cards=['card001','card002','card003'];
for(var i=0;i<50;i++){
var randomDate=new Date(2024,Math.floor(Math.random()*12),Math.floor(Math.random()*28)+1);
var randomCard=cards[Math.floor(Math.random()*cards.length)];
var randomCategory=categories[Math.floor(Math.random()*categories.length)];
var randomAmount=Math.floor(Math.random()*5000)+500;
mockTransactions.push({transactionId:'txn'+i,cardId:randomCard,amount:randomAmount,date:randomDate,category:randomCategory,merchant:'Merchant '+i});
}
if(cardId){
mockTransactions=mockTransactions.filter(function(t){return t.cardId===cardId;});
}
if(startDate&&endDate){
mockTransactions=mockTransactions.filter(function(t){return t.date>=startDate&&t.date<=endDate;});
}
return $q.resolve(mockTransactions);
}
return{fetchMonthlyTransactions:fetchMonthlyTransactions,fetchTransactions:fetchTransactions};
}]);
})();