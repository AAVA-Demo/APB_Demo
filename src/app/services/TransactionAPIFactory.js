(function(){
'use strict';
angular.module('creditCardApp.shared').factory('TransactionAPIFactory',TransactionAPIFactory);
TransactionAPIFactory.$inject=['$http','$q'];
function TransactionAPIFactory($http,$q){
var baseUrl='/api/transactions';
return{
getTransactions:getTransactions,
getTransactionsByCard:getTransactionsByCard
};
function getTransactions(dateRange){
var deferred=$q.defer();
var mockData=generateMockTransactions();
deferred.resolve(mockData);
return deferred.promise;
}
function getTransactionsByCard(cardId){
var deferred=$q.defer();
var allTransactions=generateMockTransactions();
var filtered=allTransactions.filter(function(t){return t.cardId===cardId;});
deferred.resolve(filtered);
return deferred.promise;
}
function generateMockTransactions(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants=['Starbucks','Shell Gas','Amazon','Delta Airlines','Netflix','Electric Co','City Hospital','University','Grocery Store'];
var transactions=[];
var cardIds=['CC001','CC002','CC003'];
for(var i=0;i<50;i++){
var month=Math.floor(Math.random()*6);
var date=new Date();
date.setMonth(date.getMonth()-month);
transactions.push({transactionId:'TXN'+String(1000+i),cardId:cardIds[Math.floor(Math.random()*cardIds.length)],amount:Math.floor(Math.random()*5000)+100,transactionDate:date,merchantName:merchants[Math.floor(Math.random()*merchants.length)],category:categories[Math.floor(Math.random()*categories.length)],description:'Purchase'});
}
return transactions;
}
}
})();