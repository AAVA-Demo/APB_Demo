(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$resource','$q',function($resource,$q){
const apiEndpoint='/api/transactions/:userId';
const TransactionResource=$resource(apiEndpoint,{userId:'@userId'},{query:{method:'GET',isArray:true}});
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
const mockTransactions=function(userId){
const transactions=[];
for(let m=0;m<12;m++){
const monthDate=new Date();
monthDate.setMonth(monthDate.getMonth()-m);
for(let i=0;i<20;i++){
transactions.push({
transactionId:'t'+m+'_'+i,
cardId:'c'+(i%5+1),
amount:Math.floor(Math.random()*500)+50,
merchantName:'Merchant '+i,
category:categories[i%categories.length],
transactionDate:new Date(monthDate.getFullYear(),monthDate.getMonth(),Math.floor(Math.random()*28)+1),
description:'Transaction '+i
});
}
}
return transactions;
};
return{
getTransactions:function(userId,dateRange){
const deferred=$q.defer();
let transactions=mockTransactions(userId);
if(dateRange&&dateRange.startDate&&dateRange.endDate){
transactions=transactions.filter(function(t){
return t.transactionDate>=dateRange.startDate&&t.transactionDate<=dateRange.endDate;
});
}
deferred.resolve(transactions);
return deferred.promise;
}
};
}]);
})();