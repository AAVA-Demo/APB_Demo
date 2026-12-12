(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var factory={};
var generateMockTransactions=function(){
var transactions=[];
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants=['Restaurant A','Gas Station B','Store C','Airline D','Cinema E','Electric Co','Hospital F','University G','Misc H'];
var cards=['CC001','CC002','CC003'];
for(var i=0;i<150;i++){
var date=new Date();
date.setDate(date.getDate()-Math.floor(Math.random()*90));
transactions.push({transactionId:'TXN'+String(1000+i).padStart(5,'0'),cardId:cards[Math.floor(Math.random()*cards.length)],cardNumber:'**** **** **** '+String(1234+Math.floor(Math.random()*9000)),amount:parseFloat((Math.random()*5000+100).toFixed(2)),currency:'INR',category:categories[Math.floor(Math.random()*categories.length)],merchant:merchants[Math.floor(Math.random()*merchants.length)],transactionDate:date,status:Math.random()>0.1?'Posted':'Pending',description:'Transaction at '+merchants[Math.floor(Math.random()*merchants.length)]});
}
return transactions.sort(function(a,b){return b.transactionDate-a.transactionDate;});
};
var allTransactions=generateMockTransactions();
factory.fetchTransactions=function(userId,filters,pagination){
var deferred=$q.defer();
var filtered=allTransactions;
if(filters){
if(filters.cardId){filtered=filtered.filter(function(t){return t.cardId===filters.cardId;});}
if(filters.category){filtered=filtered.filter(function(t){return t.category===filters.category;});}
}
var pageSize=pagination&&pagination.pageSize?pagination.pageSize:20;
var currentPage=pagination&&pagination.currentPage?pagination.currentPage:1;
var startIdx=(currentPage-1)*pageSize;
var endIdx=startIdx+pageSize;
var paginatedTransactions=filtered.slice(startIdx,endIdx);
var result={transactions:paginatedTransactions,totalCount:filtered.length,currentPage:currentPage,pageSize:pageSize};
deferred.resolve(result);
return deferred.promise;
};
return factory;
}]);
})();