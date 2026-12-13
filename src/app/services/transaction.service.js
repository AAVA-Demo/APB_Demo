(function(){
'use strict';
angular.module('app').service('TransactionService',['$http','$q','API_BASE','AuthService',function($http,$q,API_BASE,AuthService){
var self=this;
this.getMonthlyTransactions=function(userId){
var deferred=$q.defer();
var mockTransactions=[
{transactionId:'TXN001',cardId:'CC001',amount:1200,category:'Food & Dining',date:new Date('2024-01-05'),description:'Restaurant',status:'Posted'},
{transactionId:'TXN002',cardId:'CC001',amount:3500,category:'Shopping',date:new Date('2024-01-08'),description:'Electronics Store',status:'Posted'},
{transactionId:'TXN003',cardId:'CC002',amount:800,category:'Fuel',date:new Date('2024-01-10'),description:'Gas Station',status:'Posted'},
{transactionId:'TXN004',cardId:'CC003',amount:5000,category:'Travel',date:new Date('2024-01-12'),description:'Flight Booking',status:'Posted'},
{transactionId:'TXN005',cardId:'CC001',amount:450,category:'Entertainment',date:new Date('2024-01-15'),description:'Movie Tickets',status:'Posted'},
{transactionId:'TXN006',cardId:'CC004',amount:1500,category:'Utilities',date:new Date('2024-01-18'),description:'Electric Bill',status:'Posted'},
{transactionId:'TXN007',cardId:'CC002',amount:2200,category:'Healthcare',date:new Date('2024-01-20'),description:'Medical Checkup',status:'Posted'},
{transactionId:'TXN008',cardId:'CC005',amount:3000,category:'Education',date:new Date('2024-01-22'),description:'Course Fee',status:'Posted'},
{transactionId:'TXN009',cardId:'CC003',amount:600,category:'Miscellaneous',date:new Date('2024-01-25'),description:'Online Subscription',status:'Posted'},
{transactionId:'TXN010',cardId:'CC001',amount:900,category:'Food & Dining',date:new Date('2024-01-28'),description:'Grocery',status:'Posted'}
];
setTimeout(function(){
deferred.resolve(mockTransactions);
},400);
return deferred.promise;
};
this.getTransactions=function(userId){
var deferred=$q.defer();
var mockAllTransactions=[];
for(var m=0;m<6;m++){
var month=new Date();
month.setMonth(month.getMonth()-m);
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
for(var i=0;i<15;i++){
var cat=categories[Math.floor(Math.random()*categories.length)];
var amt=Math.floor(Math.random()*5000)+500;
var cardIds=['CC001','CC002','CC003','CC004','CC005'];
var cid=cardIds[Math.floor(Math.random()*cardIds.length)];
mockAllTransactions.push({
transactionId:'TXN'+m+'_'+i,
cardId:cid,
amount:amt,
category:cat,
date:new Date(month.getFullYear(),month.getMonth(),Math.floor(Math.random()*28)+1),
description:'Transaction '+i,
status:'Posted'
});
}
}
setTimeout(function(){
deferred.resolve(mockAllTransactions);
},500);
return deferred.promise;
};
}]);
})();