(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionApiFactory',['$http','$q','AuthService',function($http,$q,AuthService){
const baseUrl='/api/transactions';
const factory={};
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
const generateMockTransactions=function(cardId,count){
const txns=[];
for(let i=0;i<count;i++){
const cat=categories[Math.floor(Math.random()*categories.length)];
const amt=Math.floor(Math.random()*5000)+100;
const date=new Date();
date.setDate(date.getDate()-Math.floor(Math.random()*90));
txns.push({transactionId:'TXN'+Date.now()+i,cardId:cardId||'CC001',amount:amt,merchantName:'Merchant '+i,category:cat,transactionDate:date,description:'Transaction '+i});
}
return txns;
};
factory.getTransactions=function(dateRange){
const deferred=$q.defer();
const allTxns=generateMockTransactions('CC001',30).concat(generateMockTransactions('CC002',20)).concat(generateMockTransactions('CC003',25));
setTimeout(function(){
deferred.resolve(allTxns);
},300);
return deferred.promise;
};
factory.getMonthlyTransactions=function(){
const deferred=$q.defer();
const now=new Date();
const allTxns=generateMockTransactions('CC001',30).concat(generateMockTransactions('CC002',20)).concat(generateMockTransactions('CC003',25));
const filtered=allTxns.filter(function(t){
const txDate=new Date(t.transactionDate);
return txDate.getMonth()===now.getMonth()&&txDate.getFullYear()===now.getFullYear();
});
setTimeout(function(){
deferred.resolve(filtered);
},300);
return deferred.promise;
};
factory.getTransactionsByCard=function(cardId){
const deferred=$q.defer();
const txns=generateMockTransactions(cardId,25);
setTimeout(function(){
deferred.resolve(txns);
},300);
return deferred.promise;
};
return factory;
}]);
})();